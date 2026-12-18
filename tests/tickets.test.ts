import fs from 'node:fs';
import path from 'node:path';
import { isInputObjectType, isNonNullType, isObjectType, parse } from 'graphql';
import { createExecutor } from './exectuor';
import { Logger } from '../src/logger';
import type { Address, AddressInput } from '../src/schema/address/types';
import { genSchema } from '../src/schema';

const addressesPath = path.join(process.cwd(), 'data', 'addresses.json');
const getAddressQuery = parse(`
  query GetAddress($username: String!) {
    address(username: $username) {
      street
      city
      state
      zipcode
    }
  }
`);
const createAddressMutation = parse(`
  mutation CreateAddress($username: String!, $address: AddressInput!) {
    createAddress(username: $username, address: $address) {
      street
      city
      state
      zipcode
    }
  }
`);

describe('README tickets', () => {
  test('rejects a request without the client header and includes request metadata', async () => {
    const result = await createExecutor()({
      document: getAddressQuery,
      variables: { username: 'jack' },
    });

    expect(result).toEqual(
      expect.objectContaining({
        errors: expect.arrayContaining([
          expect.objectContaining({ message: 'Missing required client header' }),
        ]),
        metadata: {
          requestId: expect.any(String),
        },
      })
    );
  });

  test('allows strata queries', async () => {
    const result = await createExecutor('strata')({
      document: getAddressQuery,
      variables: { username: 'jack' },
    });

    expect(result).toEqual(
      expect.objectContaining({
        data: {
          address: {
            street: '123 Street St.',
            city: 'Sometown',
            state: null,
            zipcode: '43215',
          },
        },
        metadata: {
          requestId: expect.any(String),
        },
      })
    );
  });

  test('uses the generated request ID and client in resolver logger context', async () => {
    const requestIdSpy = jest.spyOn(Logger.prototype, 'setRequestId');
    const clientSpy = jest.spyOn(Logger.prototype, 'setClient');

    try {
      const result = await createExecutor('test-client')({
        document: getAddressQuery,
        variables: { username: 'jack' },
      });

      expect(requestIdSpy).toHaveBeenCalledTimes(1);
      expect(clientSpy).toHaveBeenCalledWith('test-client');
      expect(result).toEqual(
        expect.objectContaining({
          metadata: { requestId: requestIdSpy.mock.calls[0][0] },
        })
      );
    } finally {
      requestIdSpy.mockRestore();
      clientSpy.mockRestore();
    }
  });

  test('rejects strata mutations before changing the address file', async () => {
    const username = `strata-${Date.now()}`;
    const before = fs.readFileSync(addressesPath, 'utf8');

    const result = await createExecutor('strata')({
      document: createAddressMutation,
      variables: {
        username,
        address: {
          street: '1 Test St.',
          city: 'Testville',
          state: 'OH',
          zipcode: '43000',
        },
      },
    });

    expect(result).toEqual(
      expect.objectContaining({
        errors: expect.arrayContaining([
          expect.objectContaining({
            message: 'Only Strata queries are allowed',
          }),
        ]),
        metadata: {
          requestId: expect.any(String),
        },
      })
    );
    expect(fs.readFileSync(addressesPath, 'utf8')).toBe(before);
  });

  test('creates an address, makes it queryable, and does not overwrite duplicates', async () => {
    const originalAddresses = fs.readFileSync(addressesPath, 'utf8');
    const username = `ticket2-${Date.now()}`;
    const address = {
      street: '1 Test St.',
      city: 'Testville',
      state: 'OH',
      zipcode: '43000',
    };

    try {
      const created = await createExecutor('other-client')({
        document: createAddressMutation,
        variables: { username, address },
      });

      expect(created).toEqual(
        expect.objectContaining({
          data: { createAddress: address },
          metadata: { requestId: expect.any(String) },
        })
      );

      const queried = await createExecutor('other-client')({
        document: getAddressQuery,
        variables: { username },
      });
      expect(queried).toEqual(
        expect.objectContaining({
          data: { address },
          metadata: { requestId: expect.any(String) },
        })
      );

      const duplicate = await createExecutor('other-client')({
        document: createAddressMutation,
        variables: {
          username,
          address: { ...address, street: 'Replacement St.' },
        },
      });
      expect(duplicate).toEqual(
        expect.objectContaining({
          errors: expect.arrayContaining([
            expect.objectContaining({
              message: `Address for username ${username} already exists.`,
            }),
          ]),
          metadata: { requestId: expect.any(String) },
        })
      );
      expect(JSON.parse(fs.readFileSync(addressesPath, 'utf8'))[username]).toEqual(address);
    } finally {
      fs.writeFileSync(addressesPath, originalAddresses);
    }
  });
});

const addressShape = {
  street: '123 Street St.',
  city: 'Sometown',
  state: null,
  zipcode: '43215',
} satisfies Address;

const legacyAddressShape: Address = {
  street: '123 Street St.',
  city: 'Sometown',
  zipcode: '43215',
};

const addressInputShape = {
  street: '123 Street St.',
  city: 'Sometown',
  state: 'OH',
  zipcode: '43215',
} satisfies AddressInput;

describe('GraphQL and TypeScript address types', () => {
  test('keeps GraphQL field names and nullability aligned with TypeScript shapes', async () => {
    const schema = await genSchema();
    const addressType = schema.getType('Address');
    const addressInputType = schema.getType('AddressInput');

    expect(isObjectType(addressType)).toBe(true);
    expect(isInputObjectType(addressInputType)).toBe(true);
    if (!isObjectType(addressType) || !isInputObjectType(addressInputType)) {
      throw new Error('Address GraphQL types are missing or have the wrong kind');
    }

    const addressFields = addressType.getFields();
    const addressInputFields = addressInputType.getFields();

    expect(Object.keys(addressFields).sort()).toEqual(Object.keys(addressShape).sort());
    expect(Object.keys(addressInputFields).sort()).toEqual(Object.keys(addressInputShape).sort());
    expect(
      Object.entries(addressFields)
        .filter(([, field]) => !isNonNullType(field.type))
        .map(([name]) => name)
        .sort()
    ).toEqual(['city', 'state', 'street', 'zipcode']);
    expect(Object.values(addressInputFields).every((field) => isNonNullType(field.type))).toBe(
      true
    );
    expect(legacyAddressShape.state).toBeUndefined();
  });
});

