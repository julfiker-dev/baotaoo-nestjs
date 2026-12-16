import type { Logger } from '@nestjs/common';
import { DataTypes } from 'sequelize';
import type { Sequelize } from 'sequelize-typescript';

/**
 * New column in a model → added to its existing table.
 * Only ADDS columns. Never changes or drops one (no `sync({ alter: true })`):
 * renamed / changed / removed columns still need a manual SQL.
 * Missing tables are skipped here: `sync()` creates them.
 */
export async function addMissingColumns(sequelize: Sequelize, logger: Logger) {
  const queryInterface = sequelize.getQueryInterface();

  for (const model of Object.values(sequelize.models)) {
    const table = model.getTableName();

    let existing: Record<string, unknown>;
    try {
      existing = await queryInterface.describeTable(table);
    } catch {
      continue;
    }

    for (const [name, attribute] of Object.entries(model.getAttributes())) {
      const column = attribute.field ?? name;
      if (column in existing) continue;
      if (attribute.type instanceof DataTypes.VIRTUAL) continue;

      await queryInterface.addColumn(table, column, attribute);
      const tableName = typeof table === 'string' ? table : table.tableName;
      logger.log(`Added column ${tableName}.${column}`);
    }
  }
}
