---
title: Tabs
icon: lucide:table-2
badges:
  - value: Nuxt UI Pro
    to: https://ui.nuxt.com/pro/prose/tabs
    target: _blank
  - value: Source
    icon: lucide:code
    to: https://github.com/ZTL-UwU/shadcn-docs-nuxt/blob/v2/layer/app/components/content/Tabs.vue
    target: _blank
---

## Usage

Each tab is a `::tabs-item`{lang="mdc"} with a `label` (and an optional `icon`), or a code block, which uses its file name as the label.

::stack
  ::div{class="p-4"}
    ::tabs
      ::tabs-item{label="PostgreSQL" icon="lucide:database"}
      ### PostgreSQL column types

      ```ts
      import { integer, pgTable } from 'drizzle-orm/pg-core';

      export const table = pgTable('table', {
        int: integer('int')
      });
      ```
      ::
      ::tabs-item{label="MySQL"}
      ### MySQL column types

      ```ts
      import { int, mysqlTable } from 'drizzle-orm/mysql-core';

      const table = mysqlTable('table', {
        int: int('int')
      });
      ```
      ::
      ::tabs-item{label="SQLite"}
      ### SQLite column types

      ```ts
      import { integer, sqliteTable } from 'drizzle-orm/sqlite-core';

      const table = sqliteTable('table', {
        id: integer('id')
      });

      // you can customize integer mode to be number, boolean, timestamp, timestamp_ms
      integer('id', { mode: 'number' });
      integer('id', { mode: 'boolean' });
      integer('id', { mode: 'timestamp_ms' });
      integer('id', { mode: 'timestamp' }); // Date
      ```
      ::
    ::
  ::
  ```mdc height=300
  ::tabs
    ::tabs-item{label="PostgreSQL" icon="lucide:database"}
    ### PostgreSQL column types

    ```ts
    import { integer, pgTable } from 'drizzle-orm/pg-core';

    export const table = pgTable('table', {
      int: integer('int')
    });
    ```
    ::
    ::tabs-item{label="MySQL"}
    ### MySQL column types

    ```ts
    import { int, mysqlTable } from 'drizzle-orm/mysql-core';

    const table = mysqlTable('table', {
      int: int('int')
    });
    ```
    ::
    ::tabs-item{label="SQLite"}
    ### SQLite column types

    ```ts
    import { integer, sqliteTable } from 'drizzle-orm/sqlite-core';

    const table = sqliteTable('table', {
      id: integer('id')
    });

    // you can customize integer mode to be number, boolean, timestamp, timestamp_ms
    integer('id', { mode: 'number' });
    integer('id', { mode: 'boolean' });
    integer('id', { mode: 'timestamp_ms' });
    integer('id', { mode: 'timestamp' }); // Date
    ```
    ::
  ::
  ```
::

### Card Style

::stack
  ::div{class="p-4"}
    ::tabs{variant="card"}
      ::tabs-item{label="Card Tab"}
      ### This is a card-style tab
      ::
      ::tabs-item{label="Tab 2" icon="lucide:atom"}
      This is Tab #2
      ::
      ```ts [Code Tab]
      console.log('Hello World!');
      ```
    ::
  ::
  ```mdc
  ::tabs{variant="card"}
    ::tabs-item{label="Card Tab"}
    ### This is a card-style tab
    ::
    ::tabs-item{label="Tab 2" icon="lucide:atom"}
    This is Tab #2
    ::
    ```ts [Code Tab]
    console.log('Hello World!');
    ```
  ::
  ```
::

### Line Style
:badge[0.6.4]{variant="outline"}

::stack
  ::div{class="p-4"}
    ::tabs{variant="line"}
      ::tabs-item{label="Preview" class="border flex min-h-[200px] w-full justify-center p-10 items-center rounded-lg shadow-xs"}
        :badge[Badge]
      ::
      ::tabs-item{label="Code"}
        ```tsx
        import { Badge } from "@/components/ui/badge"

        export function BadgeDemo() {
          return <Badge>Badge</Badge>
        }
        ```
      ::
    ::
  ::
  ```mdc
  ::tabs{variant="line"}
    ::tabs-item{label="Preview" class="border flex min-h-[200px] w-full justify-center p-10 items-center rounded-lg shadow-xs"}
      :badge[Badge]
    ::
    ::tabs-item{label="Code"}
      ```tsx
      import { Badge } from "@/components/ui/badge"

      export function BadgeDemo() {
        return <Badge>Badge</Badge>
      }
      ```
    ::
  ::
  ```
::

### Combobox Style
:badge[0.7.5]{variant="outline"}

::stack
  ::div{class="p-4"}
    ::tabs{variant="combobox" search-placeholder="Search database..." search-empty="No database found."}
      ::tabs-item{label="PostgreSQL"}
      ### PostgreSQL column types

      ```ts
      import { integer, pgTable } from 'drizzle-orm/pg-core';

      export const table = pgTable('table', {
        int: integer('int')
      });
      ```
      ::
      ::tabs-item{label="MySQL"}
      ### MySQL column types

      ```ts
      import { int, mysqlTable } from 'drizzle-orm/mysql-core';

      const table = mysqlTable('table', {
        int: int('int')
      });
      ```
      ::
      ::tabs-item{label="SQLite"}
      ### SQLite column types

      ```ts
      import { integer, sqliteTable } from 'drizzle-orm/sqlite-core';

      const table = sqliteTable('table', {
        id: integer('id')
      });

      // you can customize integer mode to be number, boolean, timestamp, timestamp_ms
      integer('id', { mode: 'number' });
      integer('id', { mode: 'boolean' });
      integer('id', { mode: 'timestamp_ms' });
      integer('id', { mode: 'timestamp' }); // Date
      ```
      ::
    ::
  ::
  ```mdc height=300
  ::tabs{variant="combobox" search-placeholder="Search database..." search-empty="No database found."}
    ::tabs-item{label="PostgreSQL"}
    ### PostgreSQL column types

    ```ts
    import { integer, pgTable } from 'drizzle-orm/pg-core';

    export const table = pgTable('table', {
      int: integer('int')
    });
    ```
    ::
    ::tabs-item{label="MySQL"}
    ### MySQL column types

    ```ts
    import { int, mysqlTable } from 'drizzle-orm/mysql-core';

    const table = mysqlTable('table', {
      int: int('int')
    });
    ```
    ::
    ::tabs-item{label="SQLite"}
    ### SQLite column types

    ```ts
    import { integer, sqliteTable } from 'drizzle-orm/sqlite-core';

    const table = sqliteTable('table', {
      id: integer('id')
    });

    // you can customize integer mode to be number, boolean, timestamp, timestamp_ms
    integer('id', { mode: 'number' });
    integer('id', { mode: 'boolean' });
    integer('id', { mode: 'timestamp_ms' });
    integer('id', { mode: 'timestamp' }); // Date
    ```
    ::
  ::
  ```
::

### Synced Tabs
:badge[0.8.0]{variant="outline"}

:read-more{to="/components/docs/pm"}

::stack
  ::div{class="p-4 md:p-8"}
    #### Scope 1
    ::tabs{variant="card" sync="your-scope-name"}
      ::tabs-item{label="Card Tab"}
      ### This is a card-style tab
      ::
      ```ts [Code Tab]
      console.log('Hello World!');
      ```
    ::
    ::tabs{variant="card" sync="your-scope-name"}
      ::tabs-item{label="Card Tab"}
      ### This is a card-style tab
      ::
      ::tabs-item{label="Tab 2" icon="lucide:atom"}
      This is Tab #2
      ::
      ```ts [Code Tab]
      console.log('Hello World!');
      ```
    ::

    #### Scope 2
    ::tabs{variant="line" sync="scope2"}
      ::tabs-item{label="Card Tab"}
      ### This is a card-style tab
      ::
      ::tabs-item{label="Tab 2" icon="lucide:atom"}
      This is Tab #2
      ::
      ```ts [Code Tab]
      console.log('Hello World!');
      ```
    ::
    ::tabs{variant="separate" sync="scope2"}
      ::tabs-item{label="Card Tab"}
      ### This is a card-style tab
      ::
      ::tabs-item{label="Tab 2" icon="lucide:atom"}
      This is Tab #2
      ::
      ```ts [Code Tab]
      console.log('Hello World!');
      ```
    ::
  ::
  ```mdc height=400
  #### Scope 1
  ::tabs{variant="card" sync="your-scope-name"}
    ::tabs-item{label="Card Tab"}
    ### This is a card-style tab
    ::
    ```ts [Code Tab]
    console.log('Hello World!');
    ```
  ::
  ::tabs{variant="card" sync="your-scope-name"}
    ::tabs-item{label="Card Tab"}
    ### This is a card-style tab
    ::
    ::tabs-item{label="Tab 2" icon="lucide:atom"}
    This is Tab #2
    ::
    ```ts [Code Tab]
    console.log('Hello World!');
    ```
  ::

  #### Scope 2
  ::tabs{variant="line" sync="scope2"}
    ::tabs-item{label="Card Tab"}
    ### This is a card-style tab
    ::
    ::tabs-item{label="Tab 2" icon="lucide:atom"}
    This is Tab #2
    ::
    ```ts [Code Tab]
    console.log('Hello World!');
    ```
  ::
  ::tabs{variant="separate" sync="scope2"}
    ::tabs-item{label="Card Tab"}
    ### This is a card-style tab
    ::
    ::tabs-item{label="Tab 2" icon="lucide:atom"}
    This is Tab #2
    ::
    ```ts [Code Tab]
    console.log('Hello World!');
    ```
  ::
  ```
::

::note
v1 used `::div{label="..."}`{lang="mdc"} for tabs. It still works, but is deprecated.
::

## Props

::field-group
  :field{name="variant" type="'separate' | 'card' | 'line' | 'combobox'" default-value="'separate'"}
  :field{name="defaultValue" type="string"}[Index or label of the tab opened first]
  :field{name="padded" type="boolean" default-value="true"}
  :field{name="disableSearch" type="boolean" default-value="false"}[For combobox variant]
  :field{name="searchPlaceholder" type="string" default-value="'Search Tab...'"}[For combobox variant]
  :field{name="searchEmpty" type="string" default-value="'No tab found.'"}[For combobox variant]
  :field{name="sync" type="string"}[Sync scope]
  :field{name="hash" type="string"}[Element id to scroll to when a tab is selected]
::

#### `::tabs-item`{lang="mdc"}

::field-group
  :field{name="label" type="string"}[Tab label]
  :field{name="icon" type="string"}[Tab icon]
::
