---
title: "@ctct/data-query"
---

# @ctct/data-query

## Description

This is a package that contains every api call we need to make in the front-end wrapped in [React Query](https://tanstack.com/query/latest/docs/framework/react/overview) hooks.

## How to use

Every hook that comes from this package will be either a [Query](https://tanstack.com/query/latest/docs/framework/react/overview) or a [Mutation](https://tanstack.com/query/latest/docs/framework/react/guides/mutations).

Because these hooks come directly from React Query you will have access to a whole host of different values. Here are some examples for what you will _typically_ want to pull out of each hook type.

### Query

For a full list of values click [here](https://tanstack.com/query/latest/docs/framework/react/reference/useQuery)

```tsx
const { isPending, isFetching, error, data } =
  api.integrations.connections.useListQuery();
```

**isPending**

> A boolean to determine if the `data` object is undefined. This means the query has either never run or the cached data has been invalidated. Use this to show a loading state.

**isFetching**

> A boolean to determine if the query is currently running. You only need to include this if you have a mutation that would invalidate your query. Use this to show a loading state.

**error**

> If the query has errored that thrown error will appear here. Use this to show an error state.

**data**

> The response from the query.

### Mutation

For a full list of values click [here](https://tanstack.com/query/latest/docs/framework/react/reference/useMutation)

```tsx
const { isPending, error, data, mutate } =
  api.integrations.connections.useCreateMutation();
```

**isPending**

> A boolean to determine if the `data` object is undefined. If you are waiting to see if the mutation succeeds include this. Use this to show a loading state.

**error**

> If the mutation has errored that thrown error will appear here. If you need to show the user an action based on a mutation failing use this.

**data**

> The response from the mutation.

**mutate**

> The most important object from the `useMutation()` hook. You call this to actually kick off the mutation.

```tsx
mutate({ myConnectionObject });
```

## Creating new data-query hooks

### How to build a Query

For a full list of options click [here](https://tanstack.com/query/latest/docs/framework/react/reference/useQuery)

Every Query we build will include the following options.

```ts
const useListQuery = (queryProp: string, opts?: object) =>
  useQuery({
    queryKey: ["api.demo.list", queryProp],
    queryFn: () => listQueryFn(queryProp).then((res) => res),
    ...opts,
  });
```

**queryKey**

> This key is what helps the Query Client determine if the data is stale or not. The first string is a unique key. We go with the same naming pattern as the final api object but the last value is just the api verb. You also need to include any parameters you are passing to the `queryFn`.

**queryFn**

> This is the function that the query will call.

**opts**

> An optional parameter so a consumer can pass along additional options to customize the query further

### How to build a Mutation

For a full list of options click [here](https://tanstack.com/query/latest/docs/framework/react/reference/useMutation)

Every Mutation we build will include the following options.

```ts
const useCreateMutation = (opts?: object) =>
  useMutation({
    mutationFn: (mutationProp: object) =>
      createConnectionFn(mutationProp).then((res) => res),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ["api.demo.list"],
      }),
    ...opts,
  });
```

**queryFn**

> This is the function that the mutation will call.

**onSuccess**

> This function runs whenever your query succeeds. We use this to invalidate related queries. In this example we are creating something new so we are invalidating the listing of those objects to force a refetch the next time that query is called.

**opts**

> An optional parameter so a consumer can pass along additional options to customize the mutation further

### Steps

Featuring example code for the `api.integrations.connections.useListQuery()` shown above

1. Create a new file in `libs/shared/@ctct/data-query/src/services` named after the new service you are creating.

```ts
integrations.ts;
```

2. Create a function that does your api call. This function should be named in accordance with our API naming standards.

```ts
const listConnectionFn = async (
  providers?: string[]
): Promise<Connection[]> => {
  let url = "/api/v1/integrations/connections";
  if (providers) url += `?providers=${providers.join(",")}`;
  const { data } = await restClient.get<{ connections: Connection[] }>(url);
  return data.connections;
};
```

3. Determine if your new hook should be a Query or a Mutation. A good rule of thumb is if you are fetching data it is a Query and if you are changing data it is a Mutation.
4. Create your hook wrapper. The name should go along with the function you just created and be prefixed with `Query` or `Mutation`. You should also always allow an optional `opts` parameter so consumers can add additional customization to the hook.

```ts
const useConnectionListQuery = (providers?: string[], opts?: object) =>
  useQuery({
    queryKey: ["api.integrations.connections.list", providers],
    queryFn: () => listConnectionFn(providers).then((res) => res),
    ...opts,
  });
```

5. Create an object at the bottom of the file. This object will reflect how you can call your hook in the front end. The name of the hook should end up being `use[verb]Query` or `use[verb]Mutation`.

```ts
const connections = {
  useListQuery: useConnectionListQuery,
};

const integrations = {
  connections: connections,
};
```

6. In the `libs/shared/@ctct/data-query/api.ts` file add your newly created hook object.

```ts
const api = {
  integrations: integrations,
};
```
