export enum RatesetStatus {
  DRAFT = 'draft',
  ACTIVE = 'active',
  PENDING = 'pending',
}

export enum TransportMode {
  AIR = 'air',
  OCEAN = 'ocean',
  ROAD = 'road',
  RAIL = 'rail',
  COURIER = 'courier',
}

export enum DataType {
  STRING = 'string',
  NUMBER = 'number',
  DATE = 'date',
  BOOLEAN = 'boolean',
  DECIMAL = 'decimal',
}

export enum AmendmentStatus {
  DRAFT = 'draft',
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

export enum AmendmentAction {
  CREATE = 'create',
  EDIT = 'edit',
  APPROVE = 'approve',
  REJECT = 'reject',
}
