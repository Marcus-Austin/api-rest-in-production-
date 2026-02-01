import {pgTable,
            uuid,
            varchar,
            timestamp, 
            boolean,
            text} from 'drizzle-orm/pg-core';

export const todos = pgTable('todos', {
    id: uuid('id').defaultRandom().primaryKey(),
    task: varchar('task', {length: 255}).notNull(),
    description: text('description'),
    dueDate: timestamp('due_date').notNull(),
    isDone: boolean('is_done').default(false).notNull(),
    doneAt: timestamp('done_at'),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),

});