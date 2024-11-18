---
title: "@ctct/data-query"
---

## Description

This is a library that contains every API call we need to make in the front-end wrapped in [React Query](https://tanstack.com/query/latest/docs/framework/react/overview) hooks.

## How to use

Every hook that comes from this library will be either a [Query](https://tanstack.com/query/latest/docs/framework/react/overview) or a [Mutation](https://tanstack.com/query/latest/docs/framework/react/guides/mutations).

Because these hooks come directly from React Query you will have access to a whole host of different values. Here are some examples for what you will _typically_ want to pull out of each hook type.

### Query

For a full list of values click [here](https://tanstack.com/query/latest/docs/framework/react/reference/useQuery)

```tsx
const { isPending, isFetching, error, data } = useAccounts();
```

**isPending**

A boolean to determine if the `data` object is undefined. This means the query has either never run or the cached data has been invalidated. Use this to show a loading state.

**isFetching**

A boolean to determine if the query is currently running. You only need to include this if you have a mutation that would invalidate your query. Use this to show a loading state.

**error**

If the query has errored that thrown error will appear here. Use this to show an error state.

**data**

The response from the query.

### Mutation

For a full list of values click [here](https://tanstack.com/query/latest/docs/framework/react/reference/useMutation)

```tsx
const { isPending, error, data, mutate } = useUpdateAccount();
```

**isPending**

A boolean to determine if the `data` object is undefined. If you are waiting to see if the mutation succeeds include this. Use this to show a loading state.

**error**

If the mutation has errored that thrown error will appear here. If you need to show the user an action based on a mutation failing use this.

**data**

The response from the mutation.

**mutate**

The most important object from the `useMutation()` hook. You call this to actually kick off the mutation.

```tsx
mutate({ myConnectionObject });
```

## Creating new data-query hooks

### How to build api functions

```tsx
const retrieveDemo = async (queryProp: string) => {
  try {
    const { data } = await restClient.get<Demo>(`/v2/demo/${queryProp}`);
    return data;
  } catch (e) {
    handleApiError(e, `GET /v2/demo/${accountId}`, queryProp);
    throw e;
  }
};
```

#### Naming

Your api functions should all start with a verb from our CRUD table matching the HTTP call you are making.

| HTTP    | Verb     |
| ------- | -------- |
| GET (1) | Retrieve |
| GET (N) | List     |
| PUT     | Update   |
| POST    | Create   |
| DELETE  | Delete   |

The rest of the name is determined by the noun you are acting on.

If you are doing a `GET` call to receive 1 account from the `/v2/accounts` endpoint you would have a method simply called `retrieve`.

If you are doing a `GET` call to receive 1 plan from the `/v2/accounts/{accountId}/plan` endpoint you would have a method called `retrievePlan`.

#### Exporting

At the bottom of the service files you will be exporting an object that represents your endpoint.

The object will be named the same as your file.

From there you can go down your list and add your newly created functions. Any functions with noun prefixes should get their own groupings and be remapped to just their CRUD verb.

```tsx
const accounts = {
  retrieve,
  plan: {
    retrieve: retrievePlan,
  },
};
```

**Calling RestClient**

All services will use the shared `RestClient` for calling `axios`. Your request should have a typed return.

**Handling Errors**

All errors should be handled with the helper `handleApiError`. You should still throw the error afterwards so the query can receive that information.

### How to build a Query

For a full list of options click [here](https://tanstack.com/query/latest/docs/framework/react/reference/useQuery)

Every query we build will include the following options.

```ts
const useRetrieveDemo = (queryProp: string, opts?: object) =>
  useQuery({
    queryKey: ['api.demo.retrieve', queryProp],
    queryFn: () => api.demo.retrieve.then((res) => res),
    ...opts,
  });
```

#### Naming

Each query will start with the `use` prefix to denote that it is a hook. The subsequent nouns should follow the api object naming patterns

```tsx
const useRetrieveAccountLogo = (accountId?: number, opts?: object) =>
  useQuery({
    queryKey: ['api.accounts.logo.retrieve', accountId],
    queryFn: () => api.accounts.logo.retrieve(accountId).then((res) => res),
    ...opts,
  });
```

Queries that call api functions that end in `retrieve` should be singular

```tsx
const useRetrieveAccount = (accountId?: number, opts?: object) =>
  useQuery({
    queryKey: ['api.accounts.retrieve', accountId],
    queryFn: () => api.accounts.retrieve(accountId).then((res) => res),
    ...opts,
  });
```

Queries that call api functions that end in `list` should be plural

```tsx
const useListAccounts = (opts?: object) =>
  useQuery({
    queryKey: ['api.accounts.list'],
    queryFn: () => api.accounts.list().then((res) => res),
    ...opts,
  });
```

**queryKey**

This key is what helps the Query Client determine if the data is stale or not. The first string is a unique key. It should match the name of the `queryFn`. You also need to include any parameters you are passing to the `queryFn`.

**queryFn**

This is the function that the query will call. It comes from the `api` object.

**opts**

An optional parameter so a consumer can pass along additional options to customize the query further

### How to build a Mutation

For a full list of options click [here](https://tanstack.com/query/latest/docs/framework/react/reference/useMutation)

Every mutation we build will include the following options.

```ts
const useUpdateDemo = (opts?: object) =>
  useMutation({
    mutationFn: (mutationProp: object) => api.demo.update(mutationProp).then((res) => res),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ['api.demo.retrieve'],
      }),
    ...opts,
  });
```

#### Naming

Each mutation will start with the `use` prefix to denote that it is a hook. Next should be the CRUD verb at the end of the api object. The subsequent nouns should follow the api object naming patterns

```tsx
const useUpdateAccountLogo = (opts?: object) =>
  useMutation({
    mutationFn: ({ updatedLogo, accountId }: { updatedLogo: Logo; accountId?: number }) =>
      api.accounts.logo.update(updatedLogo, accountId).then((res) => res),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['api.accounts.logo.retrieve'] }),
    ...opts,
  });
```

**queryFn**

This is the function that the mutation will call.

**onSuccess**

This function runs whenever your query succeeds. We use this to invalidate related queries. In this example we are creating something new so we are invalidating the listing of those objects to force a refetch the next time that query is called.

**opts**

An optional parameter so a consumer can pass along additional options to customize the mutation further

### Adding types

For each of your hooks you will have parameters and return values. These need to be typed using Typescript. For this library the types go into the `/src/types` folder with a name matching your service.

### Steps

Featuring example code for the `useAccount` query

1. Create a new file in `/src/services` named after the new service you are creating.

```ts
accounts.ts;
```

2. Create a function that does your api call. This function should be named in accordance with our [naming standards](#naming).

```ts
const retrieve = async (
  accountId = Number(useAccountMetadataStore.getState().accountId),
  client = restClient
) => {
  try {
    const { data } = await client.get<Account>(`/v2/accounts/${accountId}`);
    return data;
  } catch (e) {
    handleApiError(e, `GET /v2/accounts`, logger);
  }
};
```

3. Create an object at the bottom of the file. This object will reflect how you can call your api in the query file. It should be created in accordance with our [export standards](#exporting)

```ts
const accounts = {
  retrieve,
};
```

4. In the `/api.ts` file add your newly created hook object.

```ts
const api = {
  accounts,
};
```

5. Create a new file in `/src/queries` with the same name as your service file.

```ts
accounts.ts;
```

6. Determine if your new hook should be a Query or a Mutation. A good rule of thumb is if you are fetching data it is a Query and if you are changing data it is a Mutation.

7. Create your hook wrapper. The name should go along with our [naming standards](#naming-1). You should also always allow an optional `opts` parameter so consumers can add additional customization to the hook.

```ts
const useRetreiveAccount = (accountId?: number, opts?: object) =>
  useQuery({
    queryKey: ['api.accounts.retrieve', accountId],
    queryFn: () => api.accounts.retrieve(accountId).then((res) => res),
    ...opts,
  });
```

8. At the bottom of your file make sure to export your newly created hook

```ts
export { useRetrieveAccount };
```
