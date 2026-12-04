---
name: storing-data
description: Store application data cleanly and safely
---

- Store only durable facts and links (such as primary ID and parent ID). Never store columns that
  duplicate values derivable on read (display numbers, child indexes, copies of parent fields)
- Run every data-store query inside the component that owns that table or collection, located in
  the single query layer of the project. Create a matching component for any new table or
  collection. Mappings, providers, workers and routes request data through that component; only
  that component has a store handle
- Write stored field names only inside the owning data component. Callers pass typed values and the
  owning component builds the record
- Execute each logical change inside one store transaction instead of spreading it across multiple
  transactions
- Write only caller-supplied fields on updates
- Do not make network calls inside database transactions
- Read and write stored records as typed models converted at the store boundary, never as
  dictionary literals or key lookups
- Fix a broken migration with a forward migration
- Have migrations and backfills copy data into the new shape while leaving old data intact. Delete
  old data in a separate later step when ready
- Inspect existing data before changing storage locations (mounts, volumes, replaced instances)
- Destroy data only after positive verification and explicit confirmation. Format, wipe or replace
  only on state proven by a check; an inconclusive check blocks
- Show an explicit confirmation prompt in UI listing exactly what will be destroyed
- Use conditional database updates instead of checking in application code and writing later, since
  data can change in between
