// TODO: a BaseMessages type should be defined
// TODO: router with translated slugs should be defined so links can use those

import type { Locale } from './config';
import en from './messages/en.json';
import es from './messages/es.json';
import fr from './messages/fr.json';

// en.json is the source of truth: its shape defines the set of translation keys.
export type Messages = typeof en;

// Dot-paths of every string leaf, e.g. "signup.email".
type KeyPaths<T, Prefix extends string = ''> = {
  [K in keyof T & string]: T[K] extends string ? `${Prefix}${K}` : KeyPaths<T[K], `${Prefix}${K}.`>;
}[keyof T & string];

type KeyDiff<L extends Locale, Catalog> = {
  locale: L;
  missing: Exclude<KeyPaths<Messages>, KeyPaths<Catalog>>;
  extra: Exclude<KeyPaths<Catalog>, KeyPaths<Messages>>;
};

// TODO: this is a small site, this can be just a list of defined keys and not a calculated type
type AssertInSync<T extends { locale: Locale; missing: never; extra: never }> = T;

export type CatalogChecks = [
  AssertInSync<KeyDiff<'es', typeof es>>,
  AssertInSync<KeyDiff<'fr', typeof fr>>,
];

const catalogs = { en, es, fr } satisfies Record<Locale, Messages>;

export const getMessages = (locale: Locale): Messages => catalogs[locale];
