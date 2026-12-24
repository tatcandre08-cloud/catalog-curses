/* eslint-disable */
import * as Router from 'expo-router';

export * from 'expo-router';

declare module 'expo-router' {
  export namespace ExpoRouter {
    export interface __routes<T extends string | object = string> {
      hrefInputParams: { pathname: Router.RelativePathString, params?: Router.UnknownInputParams } | { pathname: Router.ExternalPathString, params?: Router.UnknownInputParams } | { pathname: `/`; params?: Router.UnknownInputParams; } | { pathname: `/../../catalog-curses/src/components/CourseCard`; params?: Router.UnknownInputParams; } | { pathname: `/../../catalog-curses/src/components/TmpCard`; params?: Router.UnknownInputParams; } | { pathname: `/../../catalog-curses/src/app/index`; params?: Router.UnknownInputParams; } | { pathname: `/_sitemap`; params?: Router.UnknownInputParams; } | { pathname: `/components/data/courses`; params?: Router.UnknownInputParams; } | { pathname: `/test`; params?: Router.UnknownInputParams; };
      hrefOutputParams: { pathname: Router.RelativePathString, params?: Router.UnknownOutputParams } | { pathname: Router.ExternalPathString, params?: Router.UnknownOutputParams } | { pathname: `/`; params?: Router.UnknownOutputParams; } | { pathname: `/../../catalog-curses/src/components/CourseCard`; params?: Router.UnknownOutputParams; } | { pathname: `/../../catalog-curses/src/components/TmpCard`; params?: Router.UnknownOutputParams; } | { pathname: `/../../catalog-curses/src/app/index`; params?: Router.UnknownOutputParams; } | { pathname: `/_sitemap`; params?: Router.UnknownOutputParams; } | { pathname: `/components/data/courses`; params?: Router.UnknownOutputParams; } | { pathname: `/test`; params?: Router.UnknownOutputParams; };
      href: Router.RelativePathString | Router.ExternalPathString | `/${`?${string}` | `#${string}` | ''}` | `/../../catalog-curses/src/components/CourseCard${`?${string}` | `#${string}` | ''}` | `/../../catalog-curses/src/components/TmpCard${`?${string}` | `#${string}` | ''}` | `/../../catalog-curses/src/app/index${`?${string}` | `#${string}` | ''}` | `/_sitemap${`?${string}` | `#${string}` | ''}` | `/components/data/courses${`?${string}` | `#${string}` | ''}` | `/test${`?${string}` | `#${string}` | ''}` | { pathname: Router.RelativePathString | Router.ExternalPathString | `/` | `/../../catalog-curses/src/components/CourseCard` | `/../../catalog-curses/src/components/TmpCard` | `/../../catalog-curses/src/app/index` | `/_sitemap` | `/components/data/courses` | `/test`; params?: Router.UnknownInputParams; };
    }
  }
}
