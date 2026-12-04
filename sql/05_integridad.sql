--1. Clave foránea inexistente (FK)
INSERT INTO VENTA (fechaventa, total, idcliente, idempleado)
VALUES ('2026-12-02', 100, 9999, 1);


--2. Precio negativo (CHECK)
INSERT INTO PRODUCTO
(nombre, peso, presentacion, precioventa, idcategoria)
VALUES
('Producto de prueba', 1, 'Unidad', -50, 1);


--3. Pago duplicado (UNIQUE)
INSERT INTO PAGO (monto, fechapago, metodopago, idventa)
VALUES (100, '2026-12-02', 'Efectivo', 1);
