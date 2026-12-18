export type Address = {
  street: string | null;
  city: string | null;
  state?: string | null;
  zipcode: string | null;
};

export type Addresses = {
  [key: string]: Address;
};

export type AddressInput = {
  street: string;
  city: string;
  state: string;
  zipcode: string;
};

export type Args = {
  username: string;
};


export type CreateAddressArgs = {
  username: string;
  address: AddressInput;
};
