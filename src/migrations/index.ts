import * as migration_20261128_090252_initial from './20261128_090252_initial';
import * as migration_20261129_004435_photo_slots from './20261129_004435_photo_slots';
import * as migration_20261129_015851_remove_news from './20261129_015851_remove_news';
import * as migration_20261129_020602_photo_library from './20261129_020602_photo_library';

export const migrations = [
  {
    up: migration_20261128_090252_initial.up,
    down: migration_20261128_090252_initial.down,
    name: '20261128_090252_initial',
  },
  {
    up: migration_20261129_004435_photo_slots.up,
    down: migration_20261129_004435_photo_slots.down,
    name: '20261129_004435_photo_slots',
  },
  {
    up: migration_20261129_015851_remove_news.up,
    down: migration_20261129_015851_remove_news.down,
    name: '20261129_015851_remove_news',
  },
  {
    up: migration_20261129_020602_photo_library.up,
    down: migration_20261129_020602_photo_library.down,
    name: '20261129_020602_photo_library'
  },
];
