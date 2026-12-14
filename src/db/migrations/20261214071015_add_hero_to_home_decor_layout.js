exports.up = async function up(knex) {
  // 1. Drop the old constraint if it exists (prevents errors)
  await knex.raw(`
    ALTER TABLE home_decor DROP CONSTRAINT IF EXISTS home_decor_layout_type_check;
  `);

  // 2. Widen the column slightly to avoid truncation issues
  await knex.schema.alterTable("home_decor", (table) => {
    table.string("layout_type", 30).notNullable().defaultTo("card").alter();
  });

  // 3. Add the new CHECK constraint with ALL 7 layout types
  await knex.raw(`
    ALTER TABLE home_decor ADD CONSTRAINT home_decor_layout_type_check
    CHECK (layout_type IN ('card', 'hero', 'featured', 'compact', 'medium', 'grid', 'masonry'));
  `);
};

exports.down = async function down(knex) {
  // Rollback to the previous state (without the constraint)
  await knex.raw(`
    ALTER TABLE home_decor DROP CONSTRAINT IF EXISTS home_decor_layout_type_check;
  `);

  await knex.schema.alterTable("home_decor", (table) => {
    table.string("layout_type", 20).notNullable().defaultTo("card").alter();
  });
};
