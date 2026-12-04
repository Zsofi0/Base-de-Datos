-----------------------
--Operación 1. Registrar una venta con detalle y pago
BEGIN;

-- 1. Registrar la venta
INSERT INTO VENTA (fechaventa, total, idcliente, idempleado)
VALUES ('2026-12-02', 180.00, 1, 2)
RETURNING idventa;

-- 2. Registrar el detalle de la venta
-- Utilizar un idlote existente
INSERT INTO DETALLEVENTA
(cantidad, preciounitario, subtotal, idventa, idlote)
VALUES
(2, 90.00, 180.00, 101, 1);

-- 3. Registrar el pago
INSERT INTO PAGO (monto, fechapago, metodopago, idventa)
VALUES (180.00, '2026-12-02', 'Efectivo', 101);

COMMIT;

--Verificación:
SELECT *
FROM venta
WHERE idventa = 101;

SELECT *
FROM detalleventa
WHERE idventa = 101;

SELECT *
FROM pago
WHERE idventa = 101;

---------------------------------------------------
--Operación 2. Actualizar el precio de un producto
-- 1. Consultar el precio anterior
SELECT idproducto, nombre, precioventa
FROM producto
WHERE idproducto = 1;

-- 2. Actualizar el precio
UPDATE producto
SET precioventa = 90.00
WHERE idproducto = 1;

-- 3. Verificar el nuevo precio
SELECT idproducto, nombre, precioventa
FROM producto
WHERE idproducto = 1;

---------------------------------------------------
--Operación 3. Registrar una compra a un proveedor
BEGIN;

-- 1. Registrar la compra
INSERT INTO COMPRA (fechacompra, total, idproveedor)
VALUES ('2026-12-02', 500.00, 1)
RETURNING idcompra;

-- 2. Registrar un lote para el producto
INSERT INTO LOTE (fechaelaboracion, fechavencimiento, idproducto)
VALUES ('2026-12-02', '2026-12-17', 1)
RETURNING idlote;

-- 3. Registrar el detalle de compra
INSERT INTO DETALLECOMPRA
(cantidad, preciocompra, subtotal, idcompra, idlote)
VALUES
(10, 50.00, 500.00, 51, 61);

COMMIT;

--Verificación:
SELECT *
FROM compra
WHERE idcompra = 51;

SELECT *
FROM detallecompra
WHERE idcompra = 51;


---------------------------------
--Vista para el rol de cajero
--La vista permite consultar las ventas con información básica, 
--sin mostrar datos adicionales de los clientes o empleados.
CREATE OR REPLACE VIEW vista_ventas_cajero AS
SELECT v.idventa, 
v.fechaventa,
v.total,
v.idempleado
FROM venta AS v;


--Verificación de la vista:
SELECT *
FROM vista_ventas_cajero
ORDER BY fechaventa DESC;
