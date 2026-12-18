import { Addresses, Address, Args, CreateAddressArgs } from './types';
import { GraphQLError } from 'graphql';

import fs from 'fs';
import path from 'path';

const addressesPath = path.join(process.cwd(), 'data', 'addresses.json');

const readAddresses = (): Addresses => {
  const json = fs.readFileSync(addressesPath, "utf8");
  return JSON.parse(json) as Addresses;
}

const writeAddresses = (addresses: Addresses): void => {
  fs.writeFileSync(addressesPath, JSON.stringify(addresses, null, 2));
}

const _getAddress = (username: string): Address | null => {
  const addresses = readAddresses();
  return addresses[username];
};

export const getAddress = (_: any, args: Args, context: any): Address => {
  context.logger.info('getAddress', 'Enter resolver');
  const address = _getAddress(args.username);
  if (address) {
    context.logger.info('getAddress', 'Returning address');
    return address;
  }
  context.logger.error('getAddress', 'No address found');
  throw new GraphQLError('No address found in getAddress resolver');
};


export const createAddress = (_: any, args: CreateAddressArgs, context: any): Address => {
  const { username, address } = args;

  context.logger.info('createAddress', `Creating address for username: ${username}`);
  const addresses = readAddresses();

  if (addresses[username]) {
      context.logger.error('createAddress', `Address for username ${username} already exists.`);
       throw new GraphQLError(`Address for username ${username} already exists.`);
  } else {
      context.logger.info('createAddress', `Address for username ${username} does not exist. Creating new address.`);
      writeAddresses({ ...addresses, [username]: address });
      return address;
  }
};
