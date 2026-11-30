-- 1. CLIENTE
CREATE TABLE CLIENTE (
    idcliente SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NULL,
    apellido VARCHAR(50) NULL,
    telefono VARCHAR(20) NULL,
    direccion VARCHAR(150) NULL
);

-- 2. EMPLEADO
CREATE TABLE EMPLEADO (
    idempleado SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    apellido VARCHAR(50) NOT NULL,
    telefono VARCHAR(20) NOT NULL,
    documentoidentidad VARCHAR(20) NOT NULL,
    fechacontratacion DATE NOT NULL,
    cargo VARCHAR(50) NOT NULL
);

-- 3. CATEGORIA
CREATE TABLE CATEGORIA (
    idcategoria SERIAL PRIMARY KEY,
    nombrecategoria VARCHAR(50) NOT NULL
);

-- 4. PRODUCTO
CREATE TABLE PRODUCTO (
    idproducto SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    peso DECIMAL(10,2) NOT NULL,
    precioventa DECIMAL(10,2) NOT NULL,
    fechaelaboracion DATE NOT NULL,
    fechavencimiento DATE NOT NULL,
    idcategoria INT NOT NULL REFERENCES CATEGORIA(idcategoria)
);

-- 5. VENTA
CREATE TABLE VENTA (
    idventa SERIAL PRIMARY KEY,
    fechaventa DATE NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    idcliente INT NULL REFERENCES CLIENTE(idcliente),
    idempleado INT NOT NULL REFERENCES EMPLEADO(idempleado)
);

-- 6. DETALLEVENTA
CREATE TABLE DETALLEVENTA (
    iddetalleventa SERIAL PRIMARY KEY,
    cantidad INT NOT NULL,
    preciounitario DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    idventa INT NOT NULL REFERENCES VENTA(idventa),
    idproducto INT NOT NULL REFERENCES PRODUCTO(idproducto)
);

-- 7. PAGO
CREATE TABLE PAGO (
    idpago SERIAL PRIMARY KEY,
    monto DECIMAL(10,2) NOT NULL,
    fechapago DATE NOT NULL,
    metodopago VARCHAR(30) NOT NULL,
    idventa INT NOT NULL UNIQUE REFERENCES VENTA(idventa)
);

-- 8. PROVEEDOR
CREATE TABLE PROVEEDOR (
    idproveedor SERIAL PRIMARY KEY,
    nombrerazonsocial VARCHAR(100) NOT NULL,
    telefono VARCHAR(20) NOT NULL,
    direccion VARCHAR(150) NOT NULL
);

-- 9. COMPRA
CREATE TABLE COMPRA (
    idcompra SERIAL PRIMARY KEY,
    fechacompra DATE NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    idproveedor INT NOT NULL REFERENCES PROVEEDOR(idproveedor)
);

-- 10. DETALLECOMPRA
CREATE TABLE DETALLECOMPRA (
    iddetallecompra SERIAL PRIMARY KEY,
    cantidad INT NOT NULL,
    preciocompra DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    idcompra INT NOT NULL REFERENCES COMPRA(idcompra),
    idproducto INT NOT NULL REFERENCES PRODUCTO(idproducto)
);
