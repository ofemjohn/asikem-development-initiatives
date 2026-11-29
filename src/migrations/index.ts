import * as migration_20261128_090252_initial from './20261128_090252_initial';

export const migrations = [
  {
    up: migration_20261128_090252_initial.up,
    down: migration_20261128_090252_initial.down,
    name: '20261128_090252_initial'
  },
];
