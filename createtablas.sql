-- 1. CLIENTE
CREATE TABLE CLIENTE (
    idcliente SERIAL PRIMARY KEY,
    nombre VARCHAR(50),
    apellido VARCHAR(50),
    genero VARCHAR(20),
    telefono VARCHAR(20),
    direccion VARCHAR(150),
    CONSTRAINT ck_cliente_genero
        CHECK (genero IN ('Masculino', 'Femenino'))
);

-- 2. EMPLEADO
CREATE TABLE EMPLEADO (
    idempleado SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    apellido VARCHAR(50) NOT NULL,
    genero VARCHAR(20) NOT NULL,
    telefono VARCHAR(20) NOT NULL,
    documentoidentidad VARCHAR(20) NOT NULL UNIQUE,
    fechacontratacion DATE NOT NULL,
    cargo VARCHAR(50) NOT NULL,
    CONSTRAINT ck_empleado_cargo
        CHECK (cargo IN ('Administrador', 'Cajero', 'Cocinero')),
    CONSTRAINT ck_empleado_genero
        CHECK (genero IN ('Masculino', 'Femenino'))
);

-- 3. CATEGORIA
CREATE TABLE CATEGORIA (
    idcategoria SERIAL PRIMARY KEY,
    nombrecategoria VARCHAR(50) NOT NULL UNIQUE
);

-- 4. PRODUCTO
CREATE TABLE PRODUCTO (
    idproducto SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    peso DECIMAL(10,2) NOT NULL,
    presentacion VARCHAR(20) NOT NULL,
    precioventa DECIMAL(10,2) NOT NULL,
    idcategoria INT NOT NULL,

    CONSTRAINT fk_producto_categoria
        FOREIGN KEY (idcategoria)
        REFERENCES CATEGORIA(idcategoria)
        ON DELETE RESTRICT,

    CONSTRAINT ck_producto_peso
        CHECK (peso > 0),

    CONSTRAINT ck_producto_precio
        CHECK (precioventa > 0)
);

-- 5. LOTE
CREATE TABLE LOTE (
    idlote SERIAL PRIMARY KEY,
    fechaelaboracion DATE NOT NULL,
    fechavencimiento DATE NOT NULL,
    idproducto INT NOT NULL,

    CONSTRAINT fk_lote_producto
        FOREIGN KEY (idproducto)
        REFERENCES PRODUCTO(idproducto)
        ON DELETE RESTRICT,

    CONSTRAINT ck_lote_fechas
        CHECK (fechavencimiento >= fechaelaboracion)
);

-- 6. VENTA
CREATE TABLE VENTA (
    idventa SERIAL PRIMARY KEY,
    fechaventa DATE NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    idcliente INT,
    idempleado INT NOT NULL,

    CONSTRAINT fk_venta_cliente
        FOREIGN KEY (idcliente)
        REFERENCES CLIENTE(idcliente)
        ON DELETE SET NULL,

    CONSTRAINT fk_venta_empleado
        FOREIGN KEY (idempleado)
        REFERENCES EMPLEADO(idempleado)
        ON DELETE RESTRICT,

    CONSTRAINT ck_venta_total
        CHECK (total >= 0)
);

-- 7. DETALLEVENTA
CREATE TABLE DETALLEVENTA (
    iddetalleventa SERIAL PRIMARY KEY,
    cantidad INT NOT NULL,
    preciounitario DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    idventa INT NOT NULL,
    idlote INT NOT NULL,

    CONSTRAINT fk_detalleventa_venta
        FOREIGN KEY (idventa)
        REFERENCES VENTA(idventa)
        ON DELETE CASCADE,

    CONSTRAINT fk_detalleventa_lote
        FOREIGN KEY (idlote)
        REFERENCES LOTE(idlote)
        ON DELETE RESTRICT,

    CONSTRAINT ck_detalleventa_cantidad
        CHECK (cantidad > 0),

    CONSTRAINT ck_detalleventa_precio
        CHECK (preciounitario > 0),

    CONSTRAINT ck_detalleventa_subtotal
        CHECK (subtotal >= 0)
);

-- 8. PAGO
CREATE TABLE PAGO (
    idpago SERIAL PRIMARY KEY,
    monto DECIMAL(10,2) NOT NULL,
    fechapago DATE NOT NULL,
    metodopago VARCHAR(30) NOT NULL,
    idventa INT NOT NULL UNIQUE,

    CONSTRAINT fk_pago_venta
        FOREIGN KEY (idventa)
        REFERENCES VENTA(idventa)
        ON DELETE CASCADE,

    CONSTRAINT ck_pago_monto
        CHECK (monto > 0),

    CONSTRAINT ck_pago_metodo
        CHECK (metodopago IN ('Efectivo', 'Tarjeta', 'QR'))
);

-- 9. PROVEEDOR
CREATE TABLE PROVEEDOR (
    idproveedor SERIAL PRIMARY KEY,
    nombrerazonsocial VARCHAR(100) NOT NULL,
    telefono VARCHAR(20) NOT NULL,
    direccion VARCHAR(150) NOT NULL
);

-- 10. COMPRA
CREATE TABLE COMPRA (
    idcompra SERIAL PRIMARY KEY,
    fechacompra DATE NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    idproveedor INT NOT NULL,

    CONSTRAINT fk_compra_proveedor
        FOREIGN KEY (idproveedor)
        REFERENCES PROVEEDOR(idproveedor)
        ON DELETE RESTRICT,

    CONSTRAINT ck_compra_total
        CHECK (total >= 0)
);

-- 11. DETALLECOMPRA
CREATE TABLE DETALLECOMPRA (
    iddetallecompra SERIAL PRIMARY KEY,
    cantidad INT NOT NULL,
    preciocompra DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    idcompra INT NOT NULL,
    idlote INT NOT NULL,

    CONSTRAINT fk_detallecompra_compra
        FOREIGN KEY (idcompra)
        REFERENCES COMPRA(idcompra)
        ON DELETE CASCADE,

    CONSTRAINT fk_detallecompra_lote
        FOREIGN KEY (idlote)
        REFERENCES LOTE(idlote)
        ON DELETE RESTRICT,

    CONSTRAINT ck_detallecompra_cantidad
        CHECK (cantidad > 0),

    CONSTRAINT ck_detallecompra_precio
        CHECK (preciocompra > 0),

    CONSTRAINT ck_detallecompra_subtotal
        CHECK (subtotal >= 0)
);

