---
title: '@ctct/ui-form'
---

## Description

This is a library that contains shared inputs, validation, and a field component that uses [react-hook-form](https://react-hook-form.com/).

## How to use

To use any of the components from this library you will need to set up a `FormProvider` using react-hook-form.

```tsx
const DemoForm = () => {
  interface DemoInputs {
    demoInput: string;
  }

  const methods = useForm<DemoInputs>();
  const { handleSubmit } = methods;

  const onSubmit = async (data: DemoInputs) => {
    console.log('you submitted');
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* fields go here */}
        <Button type="submit">Submit</Button>
      </form>
    </FormProvider>
  );
};
```

Once you have a form setup you can start adding the form fields. The library provides a `FormField` component to help with displaying labels, inputs, and their error state. Read more about it [here](#formfield).

```tsx
const DemoForm = () => {
  interface DemoInputs {
    demoInput: string;
  }

  const methods = useForm<DemoInputs>();
  const { handleSubmit } = methods;

  const onSubmit = async (data: DemoInputs) => {
    console.log('you submitted');
  };

  const demoInputField: FormFieldConfig<TextInput> = {
    label: 'Demo field',
    inputField: TextInput,
    inputOpts: {
      formKey: 'demoInput',
    },
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <FormField fieldConfig={demoInputField} />
        <Button type="submit">Submit</Button>
      </form>
    </FormProvider>
  );
};
```

And thats it you now have a fully working form using `react-hook-form`!

![finished form](/img/ui-form/simple-form.png)

## FormField

A component that wraps the `Field` component from `@ctct/ui-core` to include the current fields state, label, input, and error message. The component takes in a `fieldConfig` object with the shape below.

```ts
interface FormFieldConfig<
  InputField extends ElementType = ElementType,
  FooterField extends ElementType = ElementType
> {
  label?: string | ReactNode;
  inputField: InputField;
  inputOpts: InputOpts & ComponentProps<InputField>;
  footerField?: FooterField;
  footerOpts?: InputOpts & ComponentProps<FooterField>;
  className?: string;
}
```

This type was made generic to support typescript validation on inputOpts and footerOpts. You can use the type like this:

```tsx
// Input only
const nameField: FormFieldConfig<TextInput> = {
  label: 'Name',
  inputField: TextInput,
  inputOpts: {
    formKey: 'name',
  },
};

// Input and Footer
const emailField: FormFieldConfig<TextInput, CheckboxInput> = {
  label: 'Email',
  inputField: TextInput,
  inputOpts: {
    formKey: 'email',
  },
  footerField: CheckboxInput,
  footerOpts: {
    formKey: 'permission',
  },
};
```

**label**

The label for the field. This is optional and also accepts a react node for more styling.

**inputField**

The field you want to display. You can select any of the shared inputs from the library or build your own special input for the current field. Read more about it [here](#input-fields).

**inputOpts**

The options that react-hook-form needs to register your field. Read more about it [here](#inputopts).

**footerField**

A field you want to display under the error message from the input field. You can select any of the shared inputs from the library or build your own special input for the current field. Read more about it [here](#input-fields).

**footerOpts**

The options that react-hook-form needs to register your field. Read more about it [here](#inputopts).

**className**

Optional classNames for the top level field component. Good for organizing your form in a grid.

## Input Fields

This library supplies some shared input fields for you to use but you can always create your own following the patterns in the shared inputs.

Let's use `TextInput` as an example.

```tsx
import { Input } from '@ctct/ui-core';
import { type InputHTMLAttributes } from 'react';
import { useFormContext } from 'react-hook-form';

import { type InputOpts } from '../../types';

const TextInput = ({
  formKey,
  registerOpts,
  ...inputProps
}: InputOpts & InputHTMLAttributes<HTMLInputElement>) => {
  const { register } = useFormContext();
  return <Input {...register(formKey, registerOpts)} {...inputProps} />;
};

export { TextInput };
```

### InputOpts

These are the basic options that all inputs must include.

```tsx
interface InputOpts {
  formKey: string;
  registerOpts?: RegisterOptions;
}
```

**formKey**

This is the key that `react-hook-form` uses. It matches the object you created so if your form uses

```tsx
interface MyFormInputs {
  inputOne: String;
  nestedInput: {
    nestedInputOne: string;
  };
}
```

You would have `inputOne` as the key for `inputOne` and `nestedInput.nestedInputOne` as the key for `nestedInputOne`.

**registerOpts**

These are the options you can pass to `react-hook-form` to really control how users interact with the form field. Most commonly you will use these to provide different validation methods and to clean up the input from the user. These are a few commonly used examples:

```tsx
// Trimming input before validation
<TextInput
  formKey="firstName"
  registerOpts={{ setValueAs: (value: string) => value.trim() }}
/>
// Required fields
<TextInput
  formKey="firstName"
  registerOpts={{ required: { value: true, message: 'First name is required' } }}
/>
// Max length
<TextInput
  formKey="middleName"
  registerOpts={{ maxLength: { value: 20, message: 'Middle name must be 20 characters or less.' } }}
/>
// Regex pattern matching
<TextInput
  formKey="lastName"
  registerOpts={{ pattern: { value: /^[A-Za-z]+$/i, message: 'Last name must contain only letters.' } }}
/>
// Min/Max numbers
<TextInput
  formKey="age"
  type="number"
  registerOpts={{
    min: { value: 18, message: 'Age must be at least 18' },
    max: { value: 99, message: 'Age must be 99 or less' },
  }}
/>
// Custom validation
const isUniqueUsername = (username: string) => {
  if (usernames.includes(username)) return "Username must be unique!";
}
<TextInput
  formKey="userName"
  regsiterOpts={{ validate: (username: string) => isUniqueUsername(username) }}
/>
```

Read [here](https://react-hook-form.com/docs/useform/register) for the full list of registerOpts.

### Additional Props

You also want to make sure to include any additional props that the `Input` can traditionally take in. In this case you get those using `InputHTMLAttributes<HTMLInputElement>` this allows the user to pass in things like `placeholder` and `disabled`.

If you had any extra props you would append them on after this like

```tsx
const SuperSpecialTextInput = ({
  formKey,
  registerOpts,
  isSuperSpecial
  ...inputProps
}: InputOpts & InputHTMLAttributes<HTMLInputElement> & {isSuperSpecial?: boolean})
```

:::note
Make sure any additional props are optional
:::

### Controlled vs Uncontrolled Inputs

`TextInput` is one of the simplest examples because it is a **uncontrolled** input.
Uncontrolled inputs are inputs that are native to HTML. With these inputs you can work with them by spreading the `register` method.

Most inputs we build with be **controlled** inputs.
Controlled inputs are inputs that are built using components from our design system. These components must be wrapped in a `Controller` to get them to fully work with `react-hook-form`. You can read more about how to work with these inputs [here](https://react-hook-form.com/get-started#IntegratingControlledInputs).

```tsx
const CheckboxInput = ({
  formKey,
  registerOpts,
  ...inputProps
}: InputOpts & ComponentProps<typeof Checkbox>) => {
  const { control } = useFormContext();
  return (
    <Controller
      name={formKey}
      control={control}
      rules={registerOpts}
      render={({ field: { onChange: handleChange, value } }) => {
        return (
          <Checkbox
            {...inputProps}
            checked={!!value}
            onCheckedChange={handleChange}
          />
        );
      }}
    />
  );
};
```
