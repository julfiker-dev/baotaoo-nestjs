import { DataTypes } from 'sequelize';
export async function addMissingColumns(sequelize, logger) {
    const queryInterface = sequelize.getQueryInterface();
    for (const model of Object.values(sequelize.models)) {
        const table = model.getTableName();
        let existing;
        try {
            existing = await queryInterface.describeTable(table);
        }
        catch {
            continue;
        }
        for (const [name, attribute] of Object.entries(model.getAttributes())) {
            const column = attribute.field ?? name;
            if (column in existing)
                continue;
            if (attribute.type instanceof DataTypes.VIRTUAL)
                continue;
            await queryInterface.addColumn(table, column, attribute);
            const tableName = typeof table === 'string' ? table : table.tableName;
            logger.log(`Added column ${tableName}.${column}`);
        }
    }
}
//# sourceMappingURL=add-missing-columns.js.map