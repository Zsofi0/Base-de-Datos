--1. INSERT
SELECT *
FROM cliente
WHERE telefono = '79900111';

INSERT INTO cliente (nombre, apellido, genero, telefono, direccion)
VALUES ('Carlos', 'Prueba', 'Masculino', '79900111', 'Santa Cruz');


--2. UPDATE
SELECT *
FROM cliente
WHERE idcliente = 30;

UPDATE cliente
SET direccion = 'Av. Beni'
WHERE idcliente = 30;

SELECT *
FROM cliente
WHERE idcliente = 30;


--3. DELETE
SELECT *
FROM cliente
WHERE telefono = '79900111';

DELETE FROM cliente
WHERE telefono = '79900111';

SELECT *
FROM cliente
WHERE telefono = '79900111';
