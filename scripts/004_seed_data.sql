-- Insert sample categories
insert into public.categories (name, description, image_url) values
  ('Café Caliente', 'Deliciosos cafés calientes preparados al momento', '/placeholder.svg?height=200&width=200'),
  ('Café Frío', 'Refrescantes bebidas de café frías', '/placeholder.svg?height=200&width=200'),
  ('Postres', 'Dulces y postres para acompañar tu café', '/placeholder.svg?height=200&width=200'),
  ('Snacks', 'Bocadillos perfectos para cualquier momento', '/placeholder.svg?height=200&width=200');

-- Insert sample products
insert into public.products (name, description, price, category_id, image_url, stock) values
  ('Espresso', 'Café espresso italiano tradicional', 2.50, (select id from public.categories where name = 'Café Caliente' limit 1), '/placeholder.svg?height=300&width=300', 100),
  ('Cappuccino', 'Espresso con leche vaporizada y espuma', 3.50, (select id from public.categories where name = 'Café Caliente' limit 1), '/placeholder.svg?height=300&width=300', 100),
  ('Latte', 'Café con leche suave y cremoso', 4.00, (select id from public.categories where name = 'Café Caliente' limit 1), '/placeholder.svg?height=300&width=300', 100),
  ('Americano', 'Espresso con agua caliente', 3.00, (select id from public.categories where name = 'Café Caliente' limit 1), '/placeholder.svg?height=300&width=300', 100),
  ('Café Frappé', 'Café helado batido con hielo', 4.50, (select id from public.categories where name = 'Café Frío' limit 1), '/placeholder.svg?height=300&width=300', 80),
  ('Cold Brew', 'Café preparado en frío durante 12 horas', 4.00, (select id from public.categories where name = 'Café Frío' limit 1), '/placeholder.svg?height=300&width=300', 80),
  ('Croissant', 'Croissant francés recién horneado', 2.50, (select id from public.categories where name = 'Postres' limit 1), '/placeholder.svg?height=300&width=300', 50),
  ('Cheesecake', 'Tarta de queso cremosa', 5.00, (select id from public.categories where name = 'Postres' limit 1), '/placeholder.svg?height=300&width=300', 30),
  ('Brownie', 'Brownie de chocolate con nueces', 3.50, (select id from public.categories where name = 'Postres' limit 1), '/placeholder.svg?height=300&width=300', 40),
  ('Galletas', 'Galletas de chocolate caseras', 2.00, (select id from public.categories where name = 'Snacks' limit 1), '/placeholder.svg?height=300&width=300', 60);

-- Insert sample combos
insert into public.combos (name, description, price, image_url) values
  ('Combo Desayuno', 'Cappuccino + Croissant', 5.50, '/placeholder.svg?height=300&width=300'),
  ('Combo Tarde', 'Latte + Brownie', 6.50, '/placeholder.svg?height=300&width=300'),
  ('Combo Frío', 'Cold Brew + Galletas', 5.50, '/placeholder.svg?height=300&width=300');

-- Link products to combos
insert into public.combo_products (combo_id, product_id, quantity) values
  ((select id from public.combos where name = 'Combo Desayuno' limit 1), (select id from public.products where name = 'Cappuccino' limit 1), 1),
  ((select id from public.combos where name = 'Combo Desayuno' limit 1), (select id from public.products where name = 'Croissant' limit 1), 1),
  ((select id from public.combos where name = 'Combo Tarde' limit 1), (select id from public.products where name = 'Latte' limit 1), 1),
  ((select id from public.combos where name = 'Combo Tarde' limit 1), (select id from public.products where name = 'Brownie' limit 1), 1),
  ((select id from public.combos where name = 'Combo Frío' limit 1), (select id from public.products where name = 'Cold Brew' limit 1), 1),
  ((select id from public.combos where name = 'Combo Frío' limit 1), (select id from public.products where name = 'Galletas' limit 1), 2);

-- Insert sample discount
insert into public.discounts (code, description, discount_percent, valid_from, valid_until) values
  ('WELCOME10', 'Descuento de bienvenida del 10%', 10.00, now(), now() + interval '30 days'),
  ('SWEET20', 'Descuento especial del 20%', 20.00, now(), now() + interval '7 days');
