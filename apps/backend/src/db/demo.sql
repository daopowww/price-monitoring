BEGIN;

INSERT INTO products (id, name, brand, manufacturer_article)
VALUES (1, 'Смеситель BauLoop', 'GROHE', '23337000')
ON CONFLICT (id) DO NOTHING;

INSERT INTO stores (id, name)
VALUES (1, 'Kredstore'), (2, 'Aquanet')
ON CONFLICT (id) DO NOTHING;

INSERT INTO product_links (product_id, store_id, url)
VALUES
    (1, 1, 'https://kredstore.ru/smesiteli/smesiteli-dlya-rakoviny/37874'),
    (1, 2, 'https://www.aquanet.ru/product/smesitel-dlya-rakoviny-grohe-bauloop-23337000/')
ON CONFLICT (product_id, store_id) DO NOTHING;

COMMIT;

INSERT INTO price_checks (product_link_id, status, price_kopecks, error_message)
VALUES
    (1, 'success', 649000, NULL),
    (1, 'error', NULL, 'HTTP 403 Forbidden');