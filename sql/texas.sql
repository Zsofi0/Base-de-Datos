--
-- PostgreSQL database dump
--

\restrict glhGu1aeuioK0ButRCkqouOfKYRSBIgAwZ6fjLQ1ECD060DjPW5koZOWuduBuwU

-- Dumped from database version 18.6
-- Dumped by pg_dump version 18.6

-- Started on 2026-12-04 12:12:26

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 224 (class 1259 OID 33226)
-- Name: categoria; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.categoria (
    idcategoria integer NOT NULL,
    nombrecategoria character varying(50) NOT NULL
);


ALTER TABLE public.categoria OWNER TO postgres;

--
-- TOC entry 223 (class 1259 OID 33225)
-- Name: categoria_idcategoria_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.categoria_idcategoria_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.categoria_idcategoria_seq OWNER TO postgres;

--
-- TOC entry 5046 (class 0 OID 0)
-- Dependencies: 223
-- Name: categoria_idcategoria_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.categoria_idcategoria_seq OWNED BY public.categoria.idcategoria;


--
-- TOC entry 220 (class 1259 OID 33198)
-- Name: cliente; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.cliente (
    idcliente integer NOT NULL,
    nombre character varying(50),
    apellido character varying(50),
    genero character varying(20),
    telefono character varying(20),
    direccion character varying(150),
    CONSTRAINT ck_cliente_genero CHECK (((genero)::text = ANY ((ARRAY['Masculino'::character varying, 'Femenino'::character varying])::text[])))
);


ALTER TABLE public.cliente OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 33197)
-- Name: cliente_idcliente_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.cliente_idcliente_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.cliente_idcliente_seq OWNER TO postgres;

--
-- TOC entry 5047 (class 0 OID 0)
-- Dependencies: 219
-- Name: cliente_idcliente_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.cliente_idcliente_seq OWNED BY public.cliente.idcliente;


--
-- TOC entry 238 (class 1259 OID 33356)
-- Name: compra; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.compra (
    idcompra integer NOT NULL,
    fechacompra date NOT NULL,
    total numeric(10,2) NOT NULL,
    idproveedor integer NOT NULL,
    CONSTRAINT ck_compra_total CHECK ((total >= (0)::numeric))
);


ALTER TABLE public.compra OWNER TO postgres;

--
-- TOC entry 237 (class 1259 OID 33355)
-- Name: compra_idcompra_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.compra_idcompra_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.compra_idcompra_seq OWNER TO postgres;

--
-- TOC entry 5048 (class 0 OID 0)
-- Dependencies: 237
-- Name: compra_idcompra_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.compra_idcompra_seq OWNED BY public.compra.idcompra;


--
-- TOC entry 240 (class 1259 OID 33373)
-- Name: detallecompra; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.detallecompra (
    iddetallecompra integer NOT NULL,
    cantidad integer NOT NULL,
    preciocompra numeric(10,2) NOT NULL,
    subtotal numeric(10,2) NOT NULL,
    idcompra integer NOT NULL,
    idlote integer NOT NULL,
    CONSTRAINT ck_detallecompra_cantidad CHECK ((cantidad > 0)),
    CONSTRAINT ck_detallecompra_precio CHECK ((preciocompra > (0)::numeric)),
    CONSTRAINT ck_detallecompra_subtotal CHECK ((subtotal >= (0)::numeric))
);


ALTER TABLE public.detallecompra OWNER TO postgres;

--
-- TOC entry 239 (class 1259 OID 33372)
-- Name: detallecompra_iddetallecompra_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.detallecompra_iddetallecompra_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.detallecompra_iddetallecompra_seq OWNER TO postgres;

--
-- TOC entry 5049 (class 0 OID 0)
-- Dependencies: 239
-- Name: detallecompra_iddetallecompra_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.detallecompra_iddetallecompra_seq OWNED BY public.detallecompra.iddetallecompra;


--
-- TOC entry 232 (class 1259 OID 33298)
-- Name: detalleventa; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.detalleventa (
    iddetalleventa integer NOT NULL,
    cantidad integer NOT NULL,
    preciounitario numeric(10,2) NOT NULL,
    subtotal numeric(10,2) NOT NULL,
    idventa integer NOT NULL,
    idlote integer NOT NULL,
    CONSTRAINT ck_detalleventa_cantidad CHECK ((cantidad > 0)),
    CONSTRAINT ck_detalleventa_precio CHECK ((preciounitario > (0)::numeric)),
    CONSTRAINT ck_detalleventa_subtotal CHECK ((subtotal >= (0)::numeric))
);


ALTER TABLE public.detalleventa OWNER TO postgres;

--
-- TOC entry 231 (class 1259 OID 33297)
-- Name: detalleventa_iddetalleventa_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.detalleventa_iddetalleventa_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.detalleventa_iddetalleventa_seq OWNER TO postgres;

--
-- TOC entry 5050 (class 0 OID 0)
-- Dependencies: 231
-- Name: detalleventa_iddetalleventa_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.detalleventa_iddetalleventa_seq OWNED BY public.detalleventa.iddetalleventa;


--
-- TOC entry 222 (class 1259 OID 33207)
-- Name: empleado; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.empleado (
    idempleado integer NOT NULL,
    nombre character varying(50) NOT NULL,
    apellido character varying(50) NOT NULL,
    genero character varying(20) NOT NULL,
    telefono character varying(20) NOT NULL,
    documentoidentidad character varying(20) NOT NULL,
    fechacontratacion date NOT NULL,
    cargo character varying(50) NOT NULL,
    CONSTRAINT ck_empleado_cargo CHECK (((cargo)::text = ANY ((ARRAY['Administrador'::character varying, 'Cajero'::character varying, 'Cocinero'::character varying])::text[]))),
    CONSTRAINT ck_empleado_genero CHECK (((genero)::text = ANY ((ARRAY['Masculino'::character varying, 'Femenino'::character varying])::text[])))
);


ALTER TABLE public.empleado OWNER TO postgres;

--
-- TOC entry 221 (class 1259 OID 33206)
-- Name: empleado_idempleado_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.empleado_idempleado_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.empleado_idempleado_seq OWNER TO postgres;

--
-- TOC entry 5051 (class 0 OID 0)
-- Dependencies: 221
-- Name: empleado_idempleado_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.empleado_idempleado_seq OWNED BY public.empleado.idempleado;


--
-- TOC entry 228 (class 1259 OID 33259)
-- Name: lote; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.lote (
    idlote integer NOT NULL,
    fechaelaboracion date NOT NULL,
    fechavencimiento date NOT NULL,
    idproducto integer NOT NULL,
    CONSTRAINT ck_lote_fechas CHECK ((fechavencimiento >= fechaelaboracion))
);


ALTER TABLE public.lote OWNER TO postgres;

--
-- TOC entry 227 (class 1259 OID 33258)
-- Name: lote_idlote_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.lote_idlote_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.lote_idlote_seq OWNER TO postgres;

--
-- TOC entry 5052 (class 0 OID 0)
-- Dependencies: 227
-- Name: lote_idlote_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.lote_idlote_seq OWNED BY public.lote.idlote;


--
-- TOC entry 234 (class 1259 OID 33324)
-- Name: pago; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.pago (
    idpago integer NOT NULL,
    monto numeric(10,2) NOT NULL,
    fechapago date NOT NULL,
    metodopago character varying(30) NOT NULL,
    idventa integer NOT NULL,
    CONSTRAINT ck_pago_metodo CHECK (((metodopago)::text = ANY ((ARRAY['Efectivo'::character varying, 'Tarjeta'::character varying, 'QR'::character varying])::text[]))),
    CONSTRAINT ck_pago_monto CHECK ((monto > (0)::numeric))
);


ALTER TABLE public.pago OWNER TO postgres;

--
-- TOC entry 233 (class 1259 OID 33323)
-- Name: pago_idpago_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.pago_idpago_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.pago_idpago_seq OWNER TO postgres;

--
-- TOC entry 5053 (class 0 OID 0)
-- Dependencies: 233
-- Name: pago_idpago_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.pago_idpago_seq OWNED BY public.pago.idpago;


--
-- TOC entry 226 (class 1259 OID 33237)
-- Name: producto; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.producto (
    idproducto integer NOT NULL,
    nombre character varying(100) NOT NULL,
    peso numeric(10,2) NOT NULL,
    presentacion character varying(20) NOT NULL,
    precioventa numeric(10,2) NOT NULL,
    idcategoria integer NOT NULL,
    CONSTRAINT ck_producto_peso CHECK ((peso > (0)::numeric)),
    CONSTRAINT ck_producto_precio CHECK ((precioventa > (0)::numeric))
);


ALTER TABLE public.producto OWNER TO postgres;

--
-- TOC entry 225 (class 1259 OID 33236)
-- Name: producto_idproducto_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.producto_idproducto_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.producto_idproducto_seq OWNER TO postgres;

--
-- TOC entry 5054 (class 0 OID 0)
-- Dependencies: 225
-- Name: producto_idproducto_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.producto_idproducto_seq OWNED BY public.producto.idproducto;


--
-- TOC entry 236 (class 1259 OID 33345)
-- Name: proveedor; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.proveedor (
    idproveedor integer NOT NULL,
    nombrerazonsocial character varying(100) NOT NULL,
    telefono character varying(20) NOT NULL,
    direccion character varying(150) NOT NULL
);


ALTER TABLE public.proveedor OWNER TO postgres;

--
-- TOC entry 235 (class 1259 OID 33344)
-- Name: proveedor_idproveedor_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.proveedor_idproveedor_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.proveedor_idproveedor_seq OWNER TO postgres;

--
-- TOC entry 5055 (class 0 OID 0)
-- Dependencies: 235
-- Name: proveedor_idproveedor_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.proveedor_idproveedor_seq OWNED BY public.proveedor.idproveedor;


--
-- TOC entry 230 (class 1259 OID 33276)
-- Name: venta; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.venta (
    idventa integer NOT NULL,
    fechaventa date NOT NULL,
    total numeric(10,2) NOT NULL,
    idcliente integer,
    idempleado integer NOT NULL,
    CONSTRAINT ck_venta_total CHECK ((total >= (0)::numeric))
);


ALTER TABLE public.venta OWNER TO postgres;

--
-- TOC entry 229 (class 1259 OID 33275)
-- Name: venta_idventa_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.venta_idventa_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.venta_idventa_seq OWNER TO postgres;

--
-- TOC entry 5056 (class 0 OID 0)
-- Dependencies: 229
-- Name: venta_idventa_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.venta_idventa_seq OWNED BY public.venta.idventa;


--
-- TOC entry 4807 (class 2604 OID 33229)
-- Name: categoria idcategoria; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.categoria ALTER COLUMN idcategoria SET DEFAULT nextval('public.categoria_idcategoria_seq'::regclass);


--
-- TOC entry 4805 (class 2604 OID 33201)
-- Name: cliente idcliente; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente ALTER COLUMN idcliente SET DEFAULT nextval('public.cliente_idcliente_seq'::regclass);


--
-- TOC entry 4814 (class 2604 OID 33359)
-- Name: compra idcompra; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.compra ALTER COLUMN idcompra SET DEFAULT nextval('public.compra_idcompra_seq'::regclass);


--
-- TOC entry 4815 (class 2604 OID 33376)
-- Name: detallecompra iddetallecompra; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.detallecompra ALTER COLUMN iddetallecompra SET DEFAULT nextval('public.detallecompra_iddetallecompra_seq'::regclass);


--
-- TOC entry 4811 (class 2604 OID 33301)
-- Name: detalleventa iddetalleventa; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.detalleventa ALTER COLUMN iddetalleventa SET DEFAULT nextval('public.detalleventa_iddetalleventa_seq'::regclass);


--
-- TOC entry 4806 (class 2604 OID 33210)
-- Name: empleado idempleado; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.empleado ALTER COLUMN idempleado SET DEFAULT nextval('public.empleado_idempleado_seq'::regclass);


--
-- TOC entry 4809 (class 2604 OID 33262)
-- Name: lote idlote; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.lote ALTER COLUMN idlote SET DEFAULT nextval('public.lote_idlote_seq'::regclass);


--
-- TOC entry 4812 (class 2604 OID 33327)
-- Name: pago idpago; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pago ALTER COLUMN idpago SET DEFAULT nextval('public.pago_idpago_seq'::regclass);


--
-- TOC entry 4808 (class 2604 OID 33240)
-- Name: producto idproducto; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.producto ALTER COLUMN idproducto SET DEFAULT nextval('public.producto_idproducto_seq'::regclass);


--
-- TOC entry 4813 (class 2604 OID 33348)
-- Name: proveedor idproveedor; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.proveedor ALTER COLUMN idproveedor SET DEFAULT nextval('public.proveedor_idproveedor_seq'::regclass);


--
-- TOC entry 4810 (class 2604 OID 33279)
-- Name: venta idventa; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.venta ALTER COLUMN idventa SET DEFAULT nextval('public.venta_idventa_seq'::regclass);


--
-- TOC entry 5024 (class 0 OID 33226)
-- Dependencies: 224
-- Data for Name: categoria; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.categoria (idcategoria, nombrecategoria) FROM stdin;
1	Res
2	Cerdo
3	Pollo
4	Pescado
5	Lácteos
\.


--
-- TOC entry 5020 (class 0 OID 33198)
-- Dependencies: 220
-- Data for Name: cliente; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.cliente (idcliente, nombre, apellido, genero, telefono, direccion) FROM stdin;
1	Carlos	Mendoza	Masculino	70012345	Av. Banzer
2	María	Fernández	Femenino	71023456	Barrio Equipetrol
3	José	Gutiérrez	Masculino	72034567	Av. Mutualista
4	Ana	Rojas	Femenino	73045678	\N
5	Luis	Vargas	Masculino	74056789	Av. Santos Dumont
6	Daniela	Suárez	Femenino	75067890	Barrio Las Palmas
7	Roberto	Pérez	Masculino	76078901	\N
8	Gabriela	Flores	Femenino	77089012	Barrio Urbari
9	Miguel	Castro	Masculino	78090123	Av. Cristo Redentor
10	Valeria	Morales	Femenino	79001234	\N
11	Fernando	Suárez	Masculino	70123456	Barrio Los Cusis
12	Camila	Torres	Femenino	70234567	\N
13	Andrés	Rivero	Masculino	70345678	Av. Virgen de Cotoca
14	Paola	Méndez	Femenino	70456789	\N
15	Javier	Cabrera	Masculino	70567890	Barrio El Remanso
16	Lucía	Ortiz	Femenino	70678901	Zona Norte
17	Diego	Sánchez	Masculino	70789012	\N
18	Natalia	Vaca	Femenino	70890123	Barrio 4 de Noviembre
19	Eduardo	Suárez	Masculino	70901234	\N
20	Carolina	Peña	Femenino	70098765	Zona Sur
21	Ricardo	Molina	Masculino	71112233	Barrio Hamacas
22	Andrea	Ribera	Femenino	72223344	\N
23	Pablo	Duarte	Masculino	73334455	Av. Alemana
24	Fernanda	Salvatierra	Femenino	74445566	Barrio El Trompillo
25	Marco	Justiniano	Masculino	75556677	\N
26	Isabel	Añez	Femenino	76667788	Barrio Guaracachi
27	Sebastián	Rivera	Masculino	77778899	Av. Radial 26
28	Mónica	Arce	Femenino	78889900	\N
29	Gabriel	Suárez	Masculino	79990011	Barrio Hamacas
30	Valentina	Roca	Femenino	70001122	\N
31	Héctor	Alarcón	Masculino	71122334	Barrio El Paraíso
32	Romina	Velasco	Femenino	71233445	\N
33	Mauricio	Céspedes	Masculino	71344556	Av. Piraí
34	Alejandra	Montenegro	Femenino	71455667	Barrio Sirari
35	Esteban	Mendoza	Masculino	71566778	\N
36	Patricia	Cuéllar	Femenino	71677889	Zona Equipetrol
37	Óscar	Guzmán	Masculino	71788990	Barrio Los Mangales
38	Claudia	López	Femenino	71899001	\N
39	Raúl	Vaca	Masculino	71900112	Av. Beni
40	Silvia	Justiniano	Femenino	72011223	Barrio Sirari
41	Alberto	Peña	Masculino	72122334	\N
42	Verónica	Rojas	Femenino	72233445	Barrio El Remanso
43	Cristian	Salazar	Masculino	72344556	Av. Grigotá
44	Natalia	Méndez	Femenino	72455667	\N
45	Rodrigo	Cárdenas	Masculino	72566778	Barrio Hamacas
46	Lorena	Aguilera	Femenino	72677889	Zona Norte
47	Felipe	Ortiz	Masculino	72788990	\N
48	Mariana	Roca	Femenino	72899001	Barrio Las Palmas
49	Gonzalo	Díaz	Masculino	72900112	Av. Santos Dumont
50	Julieta	Fernández	Femenino	73011223	\N
51	Alexis	Suárez	Masculino	73122334	Barrio España
52	Daniela	García	Femenino	73233445	\N
53	Manuel	Roca	Masculino	73344556	Av. Paraguá
54	Cecilia	Mendoza	Femenino	73455667	Barrio El Quior
55	Bruno	Vargas	Masculino	73566778	\N
56	Adriana	Flores	Femenino	73677889	Barrio La Morita
57	Tomás	Rivero	Masculino	73788990	Av. Alemana
58	Jimena	Cabrera	Femenino	73899001	\N
59	Nicolás	Molina	Masculino	73900112	Barrio Hamacas
60	Rocío	Pérez	Femenino	74011223	Zona Norte
61	Samuel	Gutiérrez	Masculino	74122334	\N
62	Micaela	Torres	Femenino	74233445	Barrio Urbari
63	Emilio	Sánchez	Masculino	74344556	Av. Mutualista
64	Bianca	Duarte	Femenino	74455667	\N
65	Franco	Céspedes	Masculino	74566778	Barrio Los Cusis
66	Antonella	Salvatierra	Femenino	74677889	Barrio Equipetrol
67	Leonardo	Castro	Masculino	74788990	\N
68	Carla	Justiniano	Femenino	74899001	Av. Banzer
69	Matías	Peña	Masculino	74900112	Barrio El Remanso
70	Elena	Arce	Femenino	75011223	\N
71	Alejandro	Méndez	Masculino	75122334	Barrio El Recreo
72	Florencia	Vargas	Femenino	75233445	\N
73	Ignacio	Cárdenas	Masculino	75344556	Av. Roca y Coronado
74	Sofía	Aguilera	Femenino	75455667	Barrio Las Palmas
75	Ramiro	Fernández	Masculino	75566778	\N
76	Victoria	Molina	Femenino	75677889	Zona Equipetrol
77	Adrián	Suárez	Masculino	75788990	Barrio El Pari
78	Marisol	Duarte	Femenino	75899001	\N
79	Gabriel	Céspedes	Masculino	75900112	Av. Cristo Redentor
80	Estefanía	Ribera	Femenino	76011223	Barrio Hamacas
81	Martín	Salvatierra	Masculino	76122334	\N
82	Paola	Justiniano	Femenino	76233445	Barrio Sirari
83	Damián	Ortiz	Masculino	76344556	Av. Beni
84	Renata	Peña	Femenino	76455667	\N
85	Kevin	Rivero	Masculino	76566778	Barrio Los Cusis
86	Amanda	Rojas	Femenino	76677889	Zona Norte
87	Marcelo	Guzmán	Masculino	76788990	\N
88	Emilia	Torres	Femenino	76899001	Barrio Urbari
89	Joaquín	Arce	Masculino	76900112	Av. Paraguá
90	Noelia	Castro	Femenino	77011223	\N
\.


--
-- TOC entry 5038 (class 0 OID 33356)
-- Dependencies: 238
-- Data for Name: compra; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.compra (idcompra, fechacompra, total, idproveedor) FROM stdin;
1	2022-03-20	1250.00	1
2	2022-04-05	980.00	2
3	2022-05-12	750.00	8
4	2022-06-18	1450.00	3
5	2022-07-09	620.00	21
6	2022-08-14	1100.00	5
7	2022-09-22	850.00	11
8	2022-10-17	1350.00	6
9	2022-11-25	920.00	14
10	2022-12-10	700.00	18
11	2023-01-15	1600.00	1
12	2023-02-20	1150.00	9
13	2023-03-18	890.00	4
14	2023-04-12	740.00	22
15	2023-05-26	1750.00	2
16	2023-06-19	980.00	12
17	2023-07-23	1250.00	15
18	2023-08-16	650.00	23
19	2023-09-28	1420.00	7
20	2023-10-21	870.00	19
21	2023-11-14	1900.00	3
22	2023-12-08	1050.00	16
23	2024-01-19	1300.00	5
24	2024-02-23	780.00	10
25	2024-03-15	1550.00	1
26	2024-04-27	920.00	24
27	2024-05-18	1180.00	13
28	2024-06-22	680.00	21
29	2024-07-13	1680.00	6
30	2024-08-25	950.00	17
31	2024-09-17	1400.00	8
32	2024-10-29	820.00	25
33	2024-11-16	1850.00	2
34	2024-12-12	1100.00	20
35	2025-01-21	1500.00	3
36	2025-02-14	890.00	11
37	2025-03-26	1750.00	4
38	2025-04-18	720.00	22
39	2025-05-23	1320.00	9
40	2025-06-15	980.00	14
41	2025-07-27	1600.00	1
42	2025-08-19	850.00	26
43	2025-09-24	1250.00	15
44	2025-10-16	1950.00	5
45	2025-11-28	1050.00	18
46	2025-12-13	1450.00	7
47	2026-01-17	1700.00	2
48	2026-03-12	920.00	12
49	2026-05-20	1380.00	16
50	2026-08-14	760.00	23
\.


--
-- TOC entry 5040 (class 0 OID 33373)
-- Dependencies: 240
-- Data for Name: detallecompra; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.detallecompra (iddetallecompra, cantidad, preciocompra, subtotal, idcompra, idlote) FROM stdin;
1	10	85.00	850.00	1	1
2	5	80.00	400.00	2	2
3	10	55.00	550.00	3	3
4	10	95.00	950.00	4	4
5	5	75.00	375.00	5	5
6	10	95.00	950.00	6	6
7	5	100.00	500.00	7	7
8	10	80.00	800.00	8	8
9	10	45.00	450.00	9	9
10	10	65.00	650.00	10	10
11	10	85.00	850.00	11	11
12	10	90.00	900.00	12	12
13	10	75.00	750.00	13	13
14	10	60.00	600.00	14	14
15	10	95.00	950.00	15	15
16	10	80.00	800.00	16	16
17	10	65.00	650.00	17	17
18	10	55.00	550.00	18	18
19	10	85.00	850.00	19	19
20	10	70.00	700.00	20	20
21	10	110.00	1100.00	21	21
22	10	90.00	900.00	22	22
23	10	95.00	950.00	23	23
24	10	65.00	650.00	24	24
25	10	85.00	850.00	25	25
26	10	75.00	750.00	26	26
27	10	80.00	800.00	27	27
28	10	55.00	550.00	28	28
29	10	100.00	1000.00	29	29
30	10	95.00	950.00	30	30
31	10	85.00	850.00	31	31
32	10	80.00	800.00	32	32
33	10	95.00	950.00	33	33
34	10	75.00	750.00	34	34
35	10	90.00	900.00	35	35
36	10	65.00	650.00	36	36
37	10	110.00	1100.00	37	37
38	10	55.00	550.00	38	38
39	10	85.00	850.00	39	39
40	10	95.00	950.00	40	40
41	10	100.00	1000.00	41	41
42	10	80.00	800.00	42	42
43	10	90.00	900.00	43	43
44	10	75.00	750.00	44	44
45	10	95.00	950.00	45	45
46	10	85.00	850.00	46	46
47	10	80.00	800.00	47	47
48	10	65.00	650.00	48	48
49	10	55.00	550.00	49	49
50	10	90.00	900.00	50	50
\.


--
-- TOC entry 5032 (class 0 OID 33298)
-- Dependencies: 232
-- Data for Name: detalleventa; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.detalleventa (iddetalleventa, cantidad, preciounitario, subtotal, idventa, idlote) FROM stdin;
1	2	85.00	170.00	1	1
2	1	95.00	95.00	2	5
3	1	225.00	225.00	3	3
4	2	65.00	130.00	4	15
5	2	95.00	190.00	5	5
6	1	85.00	85.00	6	1
7	2	110.00	220.00	7	10
8	1	145.00	145.00	8	2
9	2	110.00	220.00	9	10
10	1	120.00	120.00	10	3
11	2	90.00	180.00	11	3
12	1	95.00	95.00	12	5
13	1	110.00	110.00	13	10
14	2	110.00	220.00	14	10
15	3	65.00	195.00	15	15
16	2	120.00	240.00	16	3
17	2	80.00	160.00	17	6
18	2	110.00	220.00	18	10
19	1	125.00	125.00	19	1
20	4	85.00	340.00	20	1
21	1	95.00	95.00	21	5
22	1	85.00	85.00	22	1
23	3	110.00	330.00	23	10
24	1	145.00	145.00	24	2
25	2	110.00	220.00	25	10
26	3	65.00	195.00	26	15
27	3	95.00	285.00	27	5
28	2	80.00	160.00	28	6
29	1	95.00	95.00	29	5
30	2	110.00	220.00	30	10
31	1	135.00	135.00	31	1
32	5	90.00	450.00	32	3
33	2	110.00	220.00	33	10
34	1	185.00	185.00	34	5
35	2	95.00	190.00	35	5
36	1	175.00	175.00	36	6
37	2	110.00	220.00	37	10
38	2	105.00	210.00	38	3
39	3	110.00	330.00	39	10
40	1	155.00	155.00	40	2
41	1	145.00	145.00	41	2
42	2	115.00	230.00	42	3
43	2	90.00	180.00	43	3
44	1	95.00	95.00	44	5
45	2	105.00	210.00	45	3
46	1	155.00	155.00	46	2
47	4	80.00	320.00	47	6
48	1	115.00	115.00	48	3
49	3	90.00	270.00	49	3
50	2	95.00	190.00	50	5
51	2	120.00	240.00	51	3
52	1	165.00	165.00	52	2
53	4	95.00	380.00	53	5
54	1	125.00	125.00	54	1
55	3	95.00	285.00	55	5
56	2	102.50	205.00	56	3
57	3	125.00	375.00	57	1
58	2	75.00	150.00	58	2
59	3	110.00	330.00	59	10
60	2	112.50	225.00	60	3
61	2	95.00	190.00	61	5
62	4	85.00	340.00	62	1
63	2	110.00	220.00	63	10
64	1	160.00	160.00	64	2
65	3	95.00	285.00	65	5
66	2	110.00	220.00	66	10
67	2	95.00	190.00	67	5
68	3	120.00	360.00	68	3
69	1	145.00	145.00	69	2
70	3	75.00	225.00	70	2
71	1	185.00	185.00	71	1
72	2	110.00	220.00	72	10
73	1	125.00	125.00	73	1
74	2	155.00	310.00	74	2
75	1	145.00	145.00	75	2
76	3	75.00	225.00	76	2
77	3	110.00	330.00	77	10
78	1	175.00	175.00	78	6
79	3	95.00	285.00	79	5
80	1	155.00	155.00	80	2
81	4	85.00	340.00	81	1
82	2	95.00	190.00	82	5
83	4	105.00	420.00	83	3
84	2	80.00	160.00	84	6
85	2	110.00	220.00	85	10
86	2	115.00	230.00	86	3
87	2	95.00	190.00	87	5
88	2	95.00	190.00	88	5
89	3	95.00	285.00	89	5
90	1	155.00	155.00	90	2
91	2	110.00	220.00	91	10
92	1	195.00	195.00	92	5
93	3	110.00	330.00	93	10
94	2	80.00	160.00	94	6
95	2	95.00	190.00	95	5
96	2	110.00	220.00	96	10
97	1	155.00	155.00	97	2
98	3	90.00	270.00	98	3
99	2	95.00	190.00	99	5
100	2	175.00	350.00	100	6
\.


--
-- TOC entry 5022 (class 0 OID 33207)
-- Dependencies: 222
-- Data for Name: empleado; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.empleado (idempleado, nombre, apellido, genero, telefono, documentoidentidad, fechacontratacion, cargo) FROM stdin;
1	Roberto	Mendoza	Masculino	70012341	8543210	2022-03-15	Administrador
2	María	Gutiérrez	Femenino	71023452	9123456	2023-05-10	Cajero
3	Carlos	Fernández	Masculino	72034563	8234567	2023-08-21	Cocinero
6	Daniela	Suárez	Femenino	75067896	9567890	2025-02-17	Cajero
5	Luis	Vargas	Masculino	74056785	8456789	2024-06-03	Cajero
7	Miguel	Castro	Masculino	76078907	8678901	2025-09-08	Cajero
4	Ana	Rojas	Femenino	73045674	9345678	2024-01-12	Cocinero
\.


--
-- TOC entry 5028 (class 0 OID 33259)
-- Dependencies: 228
-- Data for Name: lote; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.lote (idlote, fechaelaboracion, fechavencimiento, idproducto) FROM stdin;
1	2022-04-10	2022-04-25	1
2	2022-06-15	2022-06-30	5
3	2022-09-08	2022-09-23	9
4	2022-11-20	2022-12-05	13
5	2023-01-12	2023-01-27	2
6	2023-03-18	2023-04-02	6
7	2023-05-22	2023-06-06	10
8	2023-07-14	2023-07-29	14
9	2023-09-25	2023-10-10	16
10	2023-12-05	2023-12-20	3
11	2024-02-10	2024-02-25	7
12	2024-04-16	2024-05-01	11
13	2024-06-20	2024-07-05	15
14	2024-08-12	2024-08-27	17
15	2024-10-30	2024-11-14	4
16	2024-12-15	2024-12-30	8
17	2025-01-20	2025-02-04	12
18	2025-03-11	2025-03-26	18
19	2025-05-19	2025-06-03	1
20	2025-07-25	2025-08-09	5
21	2025-09-14	2025-09-29	9
22	2025-11-08	2025-11-23	13
23	2026-01-15	2026-01-30	2
24	2026-02-22	2026-03-09	6
25	2026-04-05	2026-04-20	10
26	2026-05-17	2026-06-01	14
27	2026-07-09	2026-07-24	16
28	2026-08-21	2026-09-05	3
29	2026-10-12	2026-10-27	7
30	2026-11-18	2026-12-03	11
31	2022-04-10	2022-04-25	1
32	2022-06-15	2022-06-30	5
33	2022-09-08	2022-09-23	9
34	2022-11-20	2022-12-05	13
35	2023-01-12	2023-01-27	2
36	2023-03-18	2023-04-02	6
37	2023-05-22	2023-06-06	10
38	2023-07-14	2023-07-29	14
39	2023-09-25	2023-10-10	16
40	2023-12-05	2023-12-20	3
41	2024-02-10	2024-02-25	7
42	2024-04-16	2024-05-01	11
43	2024-06-20	2024-07-05	15
44	2024-08-12	2024-08-27	17
45	2024-10-30	2024-11-14	4
46	2024-12-15	2024-12-30	8
47	2025-01-20	2025-02-04	12
48	2025-03-11	2025-03-26	18
49	2025-05-19	2025-06-03	1
50	2025-07-25	2025-08-09	5
51	2025-09-14	2025-09-29	9
52	2025-11-08	2025-11-23	13
53	2026-01-15	2026-01-30	2
54	2026-02-22	2026-03-09	6
55	2026-04-05	2026-04-20	10
56	2026-05-17	2026-06-01	14
57	2026-07-09	2026-07-24	16
58	2026-08-21	2026-09-05	3
59	2026-10-12	2026-10-27	7
60	2026-11-18	2026-12-03	11
61	2022-05-12	2022-05-27	2
62	2022-07-20	2022-08-04	3
63	2022-10-15	2022-10-30	4
64	2022-12-10	2022-12-25	6
65	2022-08-05	2022-08-20	7
66	2022-03-22	2022-04-06	10
67	2023-02-14	2023-03-01	4
68	2023-04-19	2023-05-04	7
69	2023-06-23	2023-07-08	8
70	2023-08-17	2023-09-01	11
71	2023-10-21	2023-11-05	12
72	2023-11-16	2023-12-01	15
73	2024-01-18	2024-02-02	3
74	2024-03-22	2024-04-06	8
75	2024-05-14	2024-05-29	12
76	2024-07-19	2024-08-03	14
77	2024-09-23	2024-10-08	18
78	2024-11-27	2024-12-12	16
79	2025-02-16	2025-03-03	2
80	2025-04-21	2025-05-06	4
81	2025-06-18	2025-07-03	7
82	2025-08-24	2025-09-08	8
83	2025-10-13	2025-10-28	11
84	2025-12-09	2025-12-24	17
85	2026-01-28	2026-02-12	3
86	2026-03-16	2026-03-31	4
87	2026-05-22	2026-06-06	8
88	2026-07-27	2026-08-11	12
89	2026-09-19	2026-10-04	17
90	2026-11-10	2026-11-25	18
\.


--
-- TOC entry 5034 (class 0 OID 33324)
-- Dependencies: 234
-- Data for Name: pago; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.pago (idpago, monto, fechapago, metodopago, idventa) FROM stdin;
1	170.00	2022-04-15	Efectivo	1
2	95.00	2022-06-20	QR	2
3	225.00	2022-09-12	Tarjeta	3
4	130.00	2022-11-25	Efectivo	4
5	190.00	2023-01-18	QR	5
6	85.00	2023-03-22	Efectivo	6
7	260.00	2023-05-26	Tarjeta	7
8	145.00	2023-07-19	QR	8
9	310.00	2023-09-30	Efectivo	9
10	120.00	2023-12-10	Tarjeta	10
11	180.00	2024-02-15	QR	11
12	275.00	2024-04-20	Efectivo	12
13	110.00	2024-06-25	Tarjeta	13
14	350.00	2024-08-18	QR	14
15	195.00	2024-10-22	Efectivo	15
16	240.00	2024-12-16	Tarjeta	16
17	160.00	2025-01-25	QR	17
18	290.00	2025-03-18	Efectivo	18
19	125.00	2025-05-23	Tarjeta	19
20	420.00	2025-07-28	QR	20
21	215.00	2025-09-16	Efectivo	21
22	185.00	2025-11-20	Tarjeta	22
23	330.00	2025-12-15	QR	23
24	145.00	2026-01-12	Efectivo	24
25	280.00	2026-02-18	Tarjeta	25
26	195.00	2026-03-15	QR	26
27	375.00	2026-04-22	Efectivo	27
28	160.00	2026-05-19	Tarjeta	28
29	245.00	2026-06-14	QR	29
30	310.00	2026-07-21	Efectivo	30
31	135.00	2026-08-17	Tarjeta	31
32	450.00	2026-09-23	QR	32
33	220.00	2026-10-11	Efectivo	33
34	185.00	2026-10-28	Tarjeta	34
35	295.00	2026-11-05	QR	35
36	175.00	2026-11-12	Efectivo	36
37	340.00	2026-11-18	Tarjeta	37
38	210.00	2026-11-24	QR	38
39	390.00	2026-11-27	Efectivo	39
40	155.00	2026-11-30	Tarjeta	40
41	145.00	2022-05-08	QR	41
42	230.00	2022-07-14	Efectivo	42
43	180.00	2022-10-19	Tarjeta	43
44	95.00	2022-12-12	QR	44
45	210.00	2023-02-08	Efectivo	45
46	155.00	2023-04-16	Tarjeta	46
47	320.00	2023-06-21	QR	47
48	115.00	2023-08-25	Efectivo	48
49	275.00	2023-10-14	Tarjeta	49
50	190.00	2023-11-28	QR	50
51	240.00	2024-01-22	Efectivo	51
52	165.00	2024-03-17	Tarjeta	52
53	380.00	2024-05-24	QR	53
54	125.00	2024-07-13	Efectivo	54
55	295.00	2024-09-26	Tarjeta	55
56	205.00	2024-11-19	QR	56
57	175.00	2025-02-11	Efectivo	57
58	340.00	2025-04-23	Tarjeta	58
59	220.00	2025-06-16	QR	59
60	150.00	2025-08-29	Efectivo	60
61	410.00	2025-10-17	Tarjeta	61
62	185.00	2025-12-22	QR	62
63	265.00	2026-01-19	Efectivo	63
64	140.00	2026-02-26	Tarjeta	64
65	355.00	2026-03-28	QR	65
66	195.00	2026-05-08	Efectivo	66
67	285.00	2026-07-16	Tarjeta	67
68	175.00	2026-09-12	QR	68
69	430.00	2026-10-19	Efectivo	69
70	225.00	2026-11-29	Tarjeta	70
71	185.00	2022-03-28	QR	71
72	260.00	2022-08-19	Efectivo	72
73	125.00	2022-10-05	Tarjeta	73
74	310.00	2022-12-20	QR	74
75	145.00	2023-01-29	Efectivo	75
76	225.00	2023-03-12	Tarjeta	76
77	390.00	2023-05-18	QR	77
78	175.00	2023-07-26	Efectivo	78
79	285.00	2023-09-09	Tarjeta	79
80	155.00	2023-11-17	QR	80
81	340.00	2024-02-07	Efectivo	81
82	195.00	2024-04-13	Tarjeta	82
83	420.00	2024-06-29	QR	83
84	160.00	2024-08-21	Efectivo	84
85	275.00	2024-10-09	Tarjeta	85
86	230.00	2024-12-23	QR	86
87	190.00	2025-01-14	Efectivo	87
88	365.00	2025-03-27	Tarjeta	88
89	145.00	2025-05-15	QR	89
90	295.00	2025-07-22	Efectivo	90
91	215.00	2025-09-18	Tarjeta	91
92	440.00	2025-11-26	QR	92
93	175.00	2026-01-08	Efectivo	93
94	325.00	2026-02-14	Tarjeta	94
95	205.00	2026-04-17	QR	95
96	380.00	2026-06-09	Efectivo	96
97	155.00	2026-08-13	Tarjeta	97
98	270.00	2026-09-28	QR	98
99	195.00	2026-10-24	Efectivo	99
100	350.00	2026-11-28	Tarjeta	100
\.


--
-- TOC entry 5026 (class 0 OID 33237)
-- Dependencies: 226
-- Data for Name: producto; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.producto (idproducto, nombre, peso, presentacion, precioventa, idcategoria) FROM stdin;
1	Costilla de res ahumada	1.00	Kilogramo	85.00	1
2	Pecho de res ahumado	1.00	Kilogramo	95.00	1
3	Lomo de res ahumado	1.00	Kilogramo	110.00	1
4	Charque ahumado	0.50	Paquete	65.00	1
5	Costilla de cerdo ahumada	1.00	Kilogramo	75.00	2
6	Pernil de cerdo ahumado	1.00	Kilogramo	80.00	2
7	Tocino ahumado	0.50	Paquete	45.00	2
8	Chorizo ahumado	0.50	Paquete	40.00	2
9	Pollo ahumado entero	1.50	Unidad	90.00	3
10	Pechuga de pollo ahumada	1.00	Kilogramo	65.00	3
11	Alitas de pollo ahumadas	1.00	Kilogramo	55.00	3
12	Muslos de pollo ahumados	1.00	Kilogramo	60.00	3
13	Surubí ahumado	1.00	Kilogramo	100.00	4
14	Pacú ahumado	1.00	Kilogramo	95.00	4
15	Sábalo ahumado	1.00	Kilogramo	80.00	4
16	Queso ahumado	0.50	Unidad	35.00	5
17	Queso mozzarella ahumado	0.50	Unidad	45.00	5
18	Queso provolone ahumado	0.50	Unidad	55.00	5
\.


--
-- TOC entry 5036 (class 0 OID 33345)
-- Dependencies: 236
-- Data for Name: proveedor; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.proveedor (idproveedor, nombrerazonsocial, telefono, direccion) FROM stdin;
1	Carnes del Oriente S.R.L.	71012345	Av. Santos Dumont, Santa Cruz
2	Frigorífico Santa Cruz	72023456	Parque Industrial, Santa Cruz
3	Distribuidora El Ganadero	73034567	Av. Virgen de Cotoca, Santa Cruz
4	Carnicería Los Tajibos	74045678	Plan 3000, Santa Cruz
5	Frigorífico del Norte	75056789	Av. Banzer, Santa Cruz
6	Productos Porcinos del Valle	76067890	Warnes, Santa Cruz
7	Distribuidora San Martín	77078901	Av. Mutualista, Santa Cruz
8	Granja Avícola El Dorado	78089012	Cotoca, Santa Cruz
9	Avícola San Antonio	79090123	Pailón, Santa Cruz
10	Pollos del Oriente S.R.L.	70011234	Av. 2 de Agosto, Santa Cruz
11	Pescadería El Pacú	71022345	Mercado Los Pozos, Santa Cruz
12	Distribuidora de Pescados del Beni	72033456	Av. Cumavi, Santa Cruz
13	Productos Pesqueros del Oriente	73044567	Mercado Abasto, Santa Cruz
14	Lácteos San Javier	74055678	San Javier, Santa Cruz
15	Distribuidora La Vaquita	75066789	Av. Alemana, Santa Cruz
16	Quesos del Campo S.R.L.	76077890	Montero, Santa Cruz
17	Lácteos La Pradera	77088901	Av. Cristo Redentor, Santa Cruz
18	Condimentos El Sabor	78099012	Mercado Mutualista, Santa Cruz
19	Especias y Aromas S.R.L.	79010123	Av. Grigotá, Santa Cruz
20	Distribuidora Don Sazón	70021234	Mercado Abasto, Santa Cruz
21	Leña El Chaqueño	71032345	Cotoca, Santa Cruz
22	Maderas y Leña del Oriente	72043456	Warnes, Santa Cruz
23	Leña Los Pinos	73054567	La Guardia, Santa Cruz
24	Empaques Santa Cruz	74065678	Parque Industrial, Santa Cruz
25	Envases del Oriente S.R.L.	75076789	Av. Tres Pasos al Frente, Santa Cruz
26	Distribuidora PlastiPack	76087890	Av. Mutualista, Santa Cruz
27	Sal y Especias Bolivia	77098901	Av. Santos Dumont, Santa Cruz
28	Ahumados y Suministros del Oriente	78109012	Av. Banzer, Santa Cruz
29	Comercializadora El Proveedor	79120123	Mercado La Ramada, Santa Cruz
30	Distribuidora Integral Camba	70131234	Av. Doble Vía La Guardia, Santa Cruz
\.


--
-- TOC entry 5030 (class 0 OID 33276)
-- Dependencies: 230
-- Data for Name: venta; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.venta (idventa, fechaventa, total, idcliente, idempleado) FROM stdin;
1	2022-04-15	170.00	1	2
2	2022-06-20	95.00	3	3
3	2022-09-12	225.00	\N	4
4	2022-11-25	130.00	5	6
5	2023-01-18	190.00	7	2
6	2023-03-22	85.00	9	3
7	2023-05-26	260.00	11	4
8	2023-07-19	145.00	\N	5
9	2023-09-30	310.00	13	6
10	2023-12-10	120.00	15	7
11	2024-02-15	180.00	17	2
12	2024-04-20	275.00	19	3
13	2024-06-25	110.00	\N	4
14	2024-08-18	350.00	21	5
15	2024-10-22	195.00	23	6
16	2024-12-16	240.00	25	7
17	2025-01-25	160.00	27	2
18	2025-03-18	290.00	29	3
19	2025-05-23	125.00	31	4
20	2025-07-28	420.00	\N	5
21	2025-09-16	215.00	33	6
22	2025-11-20	185.00	35	7
23	2025-12-15	330.00	37	2
24	2026-01-12	145.00	39	3
25	2026-02-18	280.00	41	4
26	2026-03-15	195.00	\N	5
27	2026-04-22	375.00	43	6
28	2026-05-19	160.00	45	7
29	2026-06-14	245.00	47	2
30	2026-07-21	310.00	49	3
31	2026-08-17	135.00	51	4
32	2026-09-23	450.00	\N	5
33	2026-10-11	220.00	53	6
34	2026-10-28	185.00	55	7
35	2026-11-05	295.00	57	2
36	2026-11-12	175.00	59	3
37	2026-11-18	340.00	\N	4
38	2026-11-24	210.00	61	5
39	2026-11-27	390.00	63	6
40	2026-11-30	155.00	65	7
41	2022-05-08	145.00	2	3
42	2022-07-14	230.00	4	5
43	2022-10-19	180.00	\N	7
44	2022-12-12	95.00	6	2
45	2023-02-08	210.00	8	4
46	2023-04-16	155.00	10	6
47	2023-06-21	320.00	\N	3
48	2023-08-25	115.00	12	5
49	2023-10-14	275.00	14	7
50	2023-11-28	190.00	16	2
51	2024-01-22	240.00	18	4
52	2024-03-17	165.00	\N	6
53	2024-05-24	380.00	20	3
54	2024-07-13	125.00	22	5
55	2024-09-26	295.00	24	7
56	2024-11-19	205.00	26	2
57	2025-02-11	175.00	28	4
58	2025-04-23	340.00	30	6
59	2025-06-16	220.00	\N	3
60	2025-08-29	150.00	32	5
61	2025-10-17	410.00	34	7
62	2025-12-22	185.00	36	2
63	2026-01-19	265.00	38	4
64	2026-02-26	140.00	40	6
65	2026-03-28	355.00	\N	3
66	2026-05-08	195.00	42	5
67	2026-07-16	285.00	44	7
68	2026-09-12	175.00	46	2
69	2026-10-19	430.00	48	4
70	2026-11-29	225.00	50	6
71	2022-03-28	185.00	11	2
72	2022-08-19	260.00	13	3
73	2022-10-05	125.00	\N	5
74	2022-12-20	310.00	15	7
75	2023-01-29	145.00	17	2
76	2023-03-12	225.00	19	4
77	2023-05-18	390.00	21	6
78	2023-07-26	175.00	\N	3
79	2023-09-09	285.00	23	5
80	2023-11-17	155.00	25	7
81	2024-02-07	340.00	27	2
82	2024-04-13	195.00	29	4
83	2024-06-29	420.00	\N	6
84	2024-08-21	160.00	31	3
85	2024-10-09	275.00	33	5
86	2024-12-23	230.00	35	7
87	2025-01-14	190.00	37	2
88	2025-03-27	365.00	39	4
89	2025-05-15	145.00	\N	6
90	2025-07-22	295.00	41	3
91	2025-09-18	215.00	43	5
92	2025-11-26	440.00	45	7
93	2026-01-08	175.00	47	2
94	2026-02-14	325.00	49	4
95	2026-04-17	205.00	\N	6
96	2026-06-09	380.00	51	3
97	2026-08-13	155.00	53	5
98	2026-09-28	270.00	55	7
99	2026-10-24	195.00	57	2
100	2026-11-28	350.00	59	4
\.


--
-- TOC entry 5057 (class 0 OID 0)
-- Dependencies: 223
-- Name: categoria_idcategoria_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.categoria_idcategoria_seq', 5, true);


--
-- TOC entry 5058 (class 0 OID 0)
-- Dependencies: 219
-- Name: cliente_idcliente_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.cliente_idcliente_seq', 90, true);


--
-- TOC entry 5059 (class 0 OID 0)
-- Dependencies: 237
-- Name: compra_idcompra_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.compra_idcompra_seq', 51, true);


--
-- TOC entry 5060 (class 0 OID 0)
-- Dependencies: 239
-- Name: detallecompra_iddetallecompra_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.detallecompra_iddetallecompra_seq', 50, true);


--
-- TOC entry 5061 (class 0 OID 0)
-- Dependencies: 231
-- Name: detalleventa_iddetalleventa_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.detalleventa_iddetalleventa_seq', 100, true);


--
-- TOC entry 5062 (class 0 OID 0)
-- Dependencies: 221
-- Name: empleado_idempleado_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.empleado_idempleado_seq', 7, true);


--
-- TOC entry 5063 (class 0 OID 0)
-- Dependencies: 227
-- Name: lote_idlote_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.lote_idlote_seq', 90, true);


--
-- TOC entry 5064 (class 0 OID 0)
-- Dependencies: 233
-- Name: pago_idpago_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.pago_idpago_seq', 100, true);


--
-- TOC entry 5065 (class 0 OID 0)
-- Dependencies: 225
-- Name: producto_idproducto_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.producto_idproducto_seq', 18, true);


--
-- TOC entry 5066 (class 0 OID 0)
-- Dependencies: 235
-- Name: proveedor_idproveedor_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.proveedor_idproveedor_seq', 30, true);


--
-- TOC entry 5067 (class 0 OID 0)
-- Dependencies: 229
-- Name: venta_idventa_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.venta_idventa_seq', 100, true);


--
-- TOC entry 4839 (class 2606 OID 33235)
-- Name: categoria categoria_nombrecategoria_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.categoria
    ADD CONSTRAINT categoria_nombrecategoria_key UNIQUE (nombrecategoria);


--
-- TOC entry 4841 (class 2606 OID 33233)
-- Name: categoria categoria_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.categoria
    ADD CONSTRAINT categoria_pkey PRIMARY KEY (idcategoria);


--
-- TOC entry 4833 (class 2606 OID 33205)
-- Name: cliente cliente_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.cliente
    ADD CONSTRAINT cliente_pkey PRIMARY KEY (idcliente);


--
-- TOC entry 4859 (class 2606 OID 33366)
-- Name: compra compra_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.compra
    ADD CONSTRAINT compra_pkey PRIMARY KEY (idcompra);


--
-- TOC entry 4861 (class 2606 OID 33387)
-- Name: detallecompra detallecompra_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.detallecompra
    ADD CONSTRAINT detallecompra_pkey PRIMARY KEY (iddetallecompra);


--
-- TOC entry 4851 (class 2606 OID 33312)
-- Name: detalleventa detalleventa_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.detalleventa
    ADD CONSTRAINT detalleventa_pkey PRIMARY KEY (iddetalleventa);


--
-- TOC entry 4835 (class 2606 OID 33224)
-- Name: empleado empleado_documentoidentidad_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.empleado
    ADD CONSTRAINT empleado_documentoidentidad_key UNIQUE (documentoidentidad);


--
-- TOC entry 4837 (class 2606 OID 33222)
-- Name: empleado empleado_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.empleado
    ADD CONSTRAINT empleado_pkey PRIMARY KEY (idempleado);


--
-- TOC entry 4847 (class 2606 OID 33269)
-- Name: lote lote_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.lote
    ADD CONSTRAINT lote_pkey PRIMARY KEY (idlote);


--
-- TOC entry 4853 (class 2606 OID 33338)
-- Name: pago pago_idventa_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pago
    ADD CONSTRAINT pago_idventa_key UNIQUE (idventa);


--
-- TOC entry 4855 (class 2606 OID 33336)
-- Name: pago pago_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pago
    ADD CONSTRAINT pago_pkey PRIMARY KEY (idpago);


--
-- TOC entry 4843 (class 2606 OID 33252)
-- Name: producto producto_nombre_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.producto
    ADD CONSTRAINT producto_nombre_key UNIQUE (nombre);


--
-- TOC entry 4845 (class 2606 OID 33250)
-- Name: producto producto_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.producto
    ADD CONSTRAINT producto_pkey PRIMARY KEY (idproducto);


--
-- TOC entry 4857 (class 2606 OID 33354)
-- Name: proveedor proveedor_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.proveedor
    ADD CONSTRAINT proveedor_pkey PRIMARY KEY (idproveedor);


--
-- TOC entry 4849 (class 2606 OID 33286)
-- Name: venta venta_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.venta
    ADD CONSTRAINT venta_pkey PRIMARY KEY (idventa);


--
-- TOC entry 4869 (class 2606 OID 33367)
-- Name: compra fk_compra_proveedor; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.compra
    ADD CONSTRAINT fk_compra_proveedor FOREIGN KEY (idproveedor) REFERENCES public.proveedor(idproveedor) ON DELETE RESTRICT;


--
-- TOC entry 4870 (class 2606 OID 33388)
-- Name: detallecompra fk_detallecompra_compra; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.detallecompra
    ADD CONSTRAINT fk_detallecompra_compra FOREIGN KEY (idcompra) REFERENCES public.compra(idcompra) ON DELETE CASCADE;


--
-- TOC entry 4871 (class 2606 OID 33393)
-- Name: detallecompra fk_detallecompra_lote; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.detallecompra
    ADD CONSTRAINT fk_detallecompra_lote FOREIGN KEY (idlote) REFERENCES public.lote(idlote) ON DELETE RESTRICT;


--
-- TOC entry 4866 (class 2606 OID 33318)
-- Name: detalleventa fk_detalleventa_lote; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.detalleventa
    ADD CONSTRAINT fk_detalleventa_lote FOREIGN KEY (idlote) REFERENCES public.lote(idlote) ON DELETE RESTRICT;


--
-- TOC entry 4867 (class 2606 OID 33313)
-- Name: detalleventa fk_detalleventa_venta; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.detalleventa
    ADD CONSTRAINT fk_detalleventa_venta FOREIGN KEY (idventa) REFERENCES public.venta(idventa) ON DELETE CASCADE;


--
-- TOC entry 4863 (class 2606 OID 33270)
-- Name: lote fk_lote_producto; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.lote
    ADD CONSTRAINT fk_lote_producto FOREIGN KEY (idproducto) REFERENCES public.producto(idproducto) ON DELETE RESTRICT;


--
-- TOC entry 4868 (class 2606 OID 33339)
-- Name: pago fk_pago_venta; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.pago
    ADD CONSTRAINT fk_pago_venta FOREIGN KEY (idventa) REFERENCES public.venta(idventa) ON DELETE CASCADE;


--
-- TOC entry 4862 (class 2606 OID 33253)
-- Name: producto fk_producto_categoria; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.producto
    ADD CONSTRAINT fk_producto_categoria FOREIGN KEY (idcategoria) REFERENCES public.categoria(idcategoria) ON DELETE RESTRICT;


--
-- TOC entry 4864 (class 2606 OID 33287)
-- Name: venta fk_venta_cliente; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.venta
    ADD CONSTRAINT fk_venta_cliente FOREIGN KEY (idcliente) REFERENCES public.cliente(idcliente) ON DELETE SET NULL;


--
-- TOC entry 4865 (class 2606 OID 33292)
-- Name: venta fk_venta_empleado; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.venta
    ADD CONSTRAINT fk_venta_empleado FOREIGN KEY (idempleado) REFERENCES public.empleado(idempleado) ON DELETE RESTRICT;


-- Completed on 2026-12-04 12:12:26

--
-- PostgreSQL database dump complete
--

\unrestrict glhGu1aeuioK0ButRCkqouOfKYRSBIgAwZ6fjLQ1ECD060DjPW5koZOWuduBuwU

