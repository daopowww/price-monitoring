PRAGMA foreign_keys = ON;

CREATE TABLE products (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    brand TEXT,
    manufacturer_article TEXT
);

CREATE TABLE stores (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS product_links (
    id INTEGER PRIMARY KEY,
    product_id INTEGER NOT NULL REFERENCES products(id),
    store_id INTEGER NOT NULL REFERENCES stores(id),
    url TEXT NOT NULL,
    UNIQUE (product_id, store_id)
);

CREATE TABLE IF NOT EXISTS price_checks (
    id INTEGER PRIMARY KEY,
    product_link_id INTEGER NOT NULL REFERENCES product_links(id),
    checked_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
    status TEXT NOT NULL,
    price_kopecks INTEGER,
    error_message TEXT,
    CHECK (
    (status = 'success'
        AND price_kopecks IS NOT NULL
        AND price_kopecks >= 0
        AND error_message IS NULL)
        OR
    (status = 'error'
        AND price_kopecks IS NULL
        AND error_message IS NOT NULL
        AND length(trim(error_message)) > 0)
    )
) STRICT;