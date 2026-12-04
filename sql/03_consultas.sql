--Consultas
--C-01. Productos de la categoría Res
--Pregunta del dueño: ¿Qué productos de carne de res tenemos registrados y cuánto cuestan?
--Origen: Acta 1 – Preguntas sobre los productos.
--Resultado esperado: 4 filas, porque hay 4 productos registrados en la categoría Res.

SELECT p.nombre,
p.peso,
p.precioventa
FROM producto AS p
INNER JOIN categoria AS cat
ON p.idcategoria = cat.idcategoria
WHERE cat.nombrecategoria = 'Res';


--C-02. Empleados registrados
--Pregunta del dueño: ¿Cuáles son los empleados que trabajan en
--el negocio y qué cargo tienen?
--Origen: Acta 1 – Preguntas sobre los empleados.
--Resultado esperado: 7 filas, porque actualmente el negocio cuenta 
--con 7 empleados registrados.

SELECT em.nombre,
em.apellido,
em.telefono,
em.cargo
FROM empleado AS em
ORDER BY em.apellido ASC;


--C-03. Categorías de productos
--Pregunta del dueño: ¿Cuáles son las categorías de productos que 
--ofrece el negocio, sus identificaciones y la cantidad de productos de cada categoria?
--Origen: Acta 1 – Preguntas sobre los productos.
--Resultado esperado: 5 filas, porque se manejan cinco categorías: 
--Res, Cerdo, Pollo, Pescado y Lácteos.

SELECT cat.nombrecategoria,
cat.idcategoria
FROM categoria AS cat;


--C2. Consultas con JOIN (4)
--C-04. Ventas realizadas por los empleados
--Pregunta del dueño: ¿Qué empleado registró cada venta y cuál fue el total?
--Origen: Acta 1 – Preguntas sobre las ventas y los empleados.
--Resultado esperado: Una fila por cada venta registrada, 
--porque cada venta pertenece a un empleado.

SELECT v.idventa,
v.fechaventa,
e.nombre,
e.apellido,
v.total
FROM venta AS v
INNER JOIN empleado AS e
ON v.idempleado = e.idempleado
ORDER BY v.fechaventa DESC;

--C-05. Productos de cada compra
--Pregunta del dueño: ¿Qué productos se compraron, en qué cantidad y a qué precio?
--Origen: Acta 1 – Preguntas sobre los proveedores.
--Resultado esperado: Una fila por cada detalle de compra registrado. 

SELECT dc.idcompra,
p.nombre AS producto,
dc.cantidad,
dc.preciocompra,
dc.subtotal
FROM detallecompra AS dc
INNER JOIN lote AS l
ON dc.idlote = l.idlote
INNER JOIN producto AS p
ON l.idproducto = p.idproducto
ORDER BY dc.idcompra;

--C-06. Clientes que nunca realizaron compras
--Pregunta del dueño: ¿Qué clientes registrados todavía no han realizado ninguna compra?
--Origen: Acta 1 – Preguntas sobre los clientes.
--Resultado esperado: Depende de los clientes registrados y sus ventas. 
--Si todos realizaron compras, aparecerán 0 filas.

SELECT c.idcliente,
c.nombre,
c.apellido,
c.genero,
c.telefono
FROM cliente AS c
LEFT JOIN venta AS v
ON c.idcliente = v.idcliente
WHERE v.idventa IS NULL;


--C-07. Compras realizadas a cada proveedor
--Pregunta del dueño: ¿A qué proveedores les hemos comprado 
--y cuánto fue el total de cada compra?
--Origen: Acta 1 – Preguntas sobre los proveedores.
--Resultado esperado: 35 filas, si están registradas las 35 compras, 
--porque cada compra pertenece a un proveedor.

SELECT pr.nombrerazonsocial AS proveedor,
co.idcompra,
co.fechacompra,
co.total
FROM proveedor AS pr
INNER JOIN compra AS co
ON pr.idproveedor = co.idproveedor
ORDER BY co.fechacompra DESC;

--C3. Consultas con agregación (3)
--C-08. Cantidad de ventas por empleado
--Pregunta del dueño: ¿Cuántas ventas ha registrado cada empleado?
--Origen: Acta 1 – Preguntas sobre las ventas y los empleados.
--Resultado esperado: Hasta 7 filas, una por cada empleado que haya 
--registrado al menos una venta.

SELECT e.nombre,
e.apellido,
COUNT(v.idventa) AS cantidad_ventas
FROM empleado AS e
INNER JOIN venta AS v
ON e.idempleado = v.idempleado
GROUP BY e.idempleado, e.nombre, e.apellido
ORDER BY cantidad_ventas DESC;

--C-09. Total de compras por proveedor
--Pregunta del dueño: ¿Cuánto dinero hemos gastado en compras a cada proveedor?
--Origen: Acta 1 – Preguntas sobre los proveedores.
--Resultado esperado: Una fila por cada proveedor que tenga compras registradas.

SELECT pr.nombrerazonsocial AS proveedor,
COUNT(co.idcompra) AS cantidad_compras,
SUM(co.total) AS total_gastado
FROM proveedor AS pr
INNER JOIN compra AS co
ON pr.idproveedor = co.idproveedor
GROUP BY pr.idproveedor, pr.nombrerazonsocial
ORDER BY total_gastado DESC;

--C-10. Productos más comprados
--Pregunta del dueño: ¿Qué productos hemos comprado en cantidades mayores a 25 unidades?
--Origen: Acta 1 – Preguntas sobre los proveedores.
--Resultado esperado: Depende de las cantidades acumuladas de cada producto. 
--Aparecerán solo los productos con cantidad total comprada supere las 25 unidades.

SELECT p.nombre,
SUM(dc.cantidad) AS cantidad_comprada
FROM detallecompra AS dc
INNER JOIN lote AS l
ON dc.idlote = l.idlote
INNER JOIN producto AS p
ON l.idproducto = p.idproducto
GROUP BY p.idproducto, p.nombre
HAVING SUM(dc.cantidad) > 25
ORDER BY cantidad_comprada DESC;


--C4. Consultas con subconsultas (2)
--C-11. Productos con precio superior al promedio
--Pregunta del dueño: ¿Qué productos tienen un precio de venta 
--superior al precio promedio de todos los productos?
--Origen: Acta 1 – Preguntas sobre los productos.
--Resultado esperado: Depende de los precios registrados. 
--Aparecerán los productos con precio sea mayor al promedio general.

SELECT p.nombre,
p.precioventa
FROM producto AS p
WHERE p.precioventa > (
    SELECT AVG(p2.precioventa)
    FROM producto AS p2
)
ORDER BY p.precioventa DESC;

--C-12. Productos elaborados en 2026 y clasificación de vencimiento
--Pregunta del dueño: ¿Qué productos fueron elaborados durante 2026 
--y cómo se clasifican según su fecha de vencimiento?
--Origen: Acta 1 – Preguntas sobre los productos.
--Resultado esperado: Depende de los productos elaborados en 2026. 
--Se mostrará una fila por cada producto que cumpla la condición.

SELECT p.nombre,
l.fechaelaboracion,
l.fechavencimiento,
CASE WHEN l.fechavencimiento < DATE '2026-12-02' THEN 'Vencido'
WHEN l.fechavencimiento <= DATE '2027-01-01' THEN 'Por vencer'
ELSE 'Vigente'
END AS estado
FROM producto AS p
INNER JOIN lote AS l
ON p.idproducto = l.idproducto
WHERE EXTRACT(YEAR FROM l.fechaelaboracion) = 2026
ORDER BY l.fechavencimiento;
