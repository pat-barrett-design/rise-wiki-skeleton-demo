---
title: Accessibility
---

## What is Web Accessibility?

The **Americans with Disabilities Act** (ADA) applies to public life in America – including websites and online services. It prohibits discrimination against individuals with disabilities in the areas of employment, public accommodations, transportation, and telecommunications. This means that websites and online services operated by covered entities, such as state and local governments, places of public accommodation, and employers with 15 or more employees, must be accessible to individuals with disabilities. Just like a ramp is needed for wheelchairs to enter public spaces, web accessibility is needed for impaired users to navigate through our websites.

## What is WCAG?

Created by the [World Wide Web Consortium](https://accessibe.com/glossary/world-wide-web-consortium) (W3C), [Web Content Accessibility Guidelines](https://accessibe.com/compliance/wcag-21) (WCAG) is an internationally accepted standard for web accessibility, and has been referenced by the DOJ as the [standards](https://www.ada.gov/resources/web-guidance/#:~:text=Existing%20technical%20standards,more%20references.) websites should meet ‌under the ADA. WCAG 2.1 is currently the most widely recognized standard for web accessibility and includes guidelines for design, layout, navigation, etc. WCAG 2.2 is already published, however no jurisdictions are planning on incorporating WCAG 2.2 into web accessibility laws at the moment. WCAG 2.1 is still considered the golden standard for accessibility compliance.

## What is A11Y?

It’s _accessibility_ but shortened, A +(11 letters ‘ccessibilit’ = 11) + Y, and has become the common way of referencing the long word.

## Why?

It’s the right thing to do, [it’s the law](https://www.section508.gov/manage/laws-and-policies/) and it makes for a better product, really.

:::danger
What happens if we don’t make our website compliant? Short answer is we get sued.
:::

The process involves some organization, for the sake of an example, let’s pick the **National Federation of the Blind** (NFB). The NFB audits and finds non compliance on websites on behalf of impaired users. It has performed audits against large organizations and won eventual lawsuits when those organizations failed to meet a standard level of compliance. The case of [NFB vs Target](https://www.a11yproject.com/checklist/) has become a reference example of what not to do if being audited.

The process usually involves an intent to sue and one must show proof of progress in fixing the identified issues before initiating a formal lawsuit. Not usually a gotcha, but being in an audit is never good, it’s expensive and it disrupts company goals. Work has to suddenly shift to audit fix mode, and most likely the company will remain in the spotlight going forward for being an A11Y offender.

## Who is affected?

In our case, every web/app developer that creates a customer facing app needs to be aware of at least some of the main A11Y rules. There’s many rules and reading them is very dry, but this [checklist](https://www.a11yproject.com/checklist/) highlights the main points.

## When should I include A11Y features?

Every time front-end code is written, one must make sure code is written with accessibility in mind. It's better and faster to include A11Y features when writing new code. Updating legacy code becomes more time consuming due to refactoring.

## How do I know what features to include?

There’s options:

- Follow at least AA level compliance, the global standard.
- Follow this [checklist](https://www.a11yproject.com/checklist/) steps where applicable to make sure you’re being compliant.
- Test, test, test:
  Just about every browser has either a built in A11Y checker, or you may download a free checker. For example, if using Chrome:
  1. download Lighthouse
  2. set the category to ‘Accessibility'
  3. run the report
  4. If there's an issue, the audit report will include it along with an explanation and a suggestion on how to fix it.
- A11Y checkers sometimes make mistakes as it's only a tool, so if to the best of your knowledge the code is compliant but are still getting an audit alert, please don’t rewrite the code to fool the test and give the page a perfect score, you’re only fooling yourself and doing a disservice to users.

## Checklist

- If you're unfamiliar with A11Y verification, at the very minimum follow this [checklist](https://www.a11yproject.com/checklist/) and also use a browser accessibility checker.

## Note

- Due to the Rise app being built with Tailwind and Shadcn, the site already has some baked-in A11Y features. It does not exempt the developer from forgetting about A11Y, it should still be front and center.
- Each component contains A11Y notes if additional input is needed from the user.
- An easy example is the H level order, it should go from, e.g. H1 - H2 - H3 or sub-groupings, e.g. H1 - H2 -H3, H2 -H3. This is not completely out of the box in Rise, or FEKIt, a dev has to make sure the H levels are in proper sequential order down the page as well as any other A11Y feature.
