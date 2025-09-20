    const modal = document.getElementById("Modal");
    const Open = document.querySelector(".Abrir-Modal");
    const Close = document.getElementById("Cerrar-Modal");
    const Elementos = document.getElementById("Items");
    const total = document.querySelector("p");

    Open.onclick = function () {
        modal.style.display = "block";
    };

    Close.onclick = function () {
        modal.style.display = "none";
    };

    window.onclick = function (event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    };

    let carrito = [];

    function agregarProducto(id, Nombre, Precio, Imagen) {
        let producto = carrito.find(producto => producto.id === id);

        if (producto) {
            producto.cantidad++;
        } else {
            carrito.push({ id, Nombre, Precio, Imagen, cantidad: 1 });
        }
        actualizarCarrito();
    }

    function cambiarCantidad(id, cantidad) {
        let producto = carrito.find(producto => producto.id === id);
        
        if (producto) {
            if (cantidad > 0) {
                producto.cantidad = cantidad;
            } else {
                carrito = carrito.filter(producto => producto.id !== id);
            }
        }
        actualizarCarrito();
    }

    function eliminarProducto(id) {
        carrito = carrito.filter(producto => producto.id !== id);
        actualizarCarrito();
    }

    function actualizarCarrito() {
        Elementos.innerHTML = '';

        let totalCarrito = 0;

        carrito.forEach(producto => {
            const li = document.createElement("li");

            li.innerHTML = `
                <div style="display: flex; align-items: center; gap: 30px;">
                    <img src="${producto.Imagen}" alt="${producto.Nombre}" width="90" height="90">
                    <div>
                        <p><strong>${producto.Nombre}</strong></p>
                        <p>$${producto.Precio}</p>
                    </div>
                </div>
            `;

            const cantidadContenedor = document.createElement("div");
            cantidadContenedor.classList.add("cantidad-contenedor");

            const btnMenos = document.createElement("button");
            btnMenos.textContent = "-";
            btnMenos.onclick = () => {
                if (producto.cantidad > 1) {
                    cambiarCantidad(producto.id, producto.cantidad - 1);
                }
            };

            const cantidadInput = document.createElement("input");
            cantidadInput.type = "text";
            cantidadInput.value = producto.cantidad;
            cantidadInput.disabled = true;

            const btnMas = document.createElement("button");
            btnMas.textContent = "+";
            btnMas.onclick = () => {
                cambiarCantidad(producto.id, producto.cantidad + 1);
            };

            cantidadContenedor.appendChild(btnMenos);
            cantidadContenedor.appendChild(cantidadInput);
            cantidadContenedor.appendChild(btnMas);
            li.appendChild(cantidadContenedor);

            const btnEliminar = document.createElement("button");
            btnEliminar.textContent = "Eliminar";
            btnEliminar.onclick = () => eliminarProducto(producto.id);
            li.appendChild(btnEliminar);

            Elementos.appendChild(li);

            totalCarrito += producto.Precio * producto.cantidad;
        });

        total.textContent = `Total: $${totalCarrito.toFixed(0)}`;
    }

    document.querySelectorAll('.Agregar').forEach(button => {
    button.addEventListener('click', function (event) {
        event.preventDefault();

        const id_Producto = button.getAttribute('data-id');
        const contenedor = button.closest('.Producto');
        const Nombre_Producto = contenedor.querySelector('.Nombre').textContent;
        const Precio_Producto = parseFloat(contenedor.querySelector('.Precio').textContent.replace('$', ''));
        const Imagen_Producto = contenedor.querySelector('img').getAttribute('src');

        agregarProducto(id_Producto, Nombre_Producto, Precio_Producto, Imagen_Producto);

        let msg = document.getElementById("mensajeCarrito");
        if (msg) {
            msg.style.display = "block";
            setTimeout(() => {
                msg.style.display = "none";
            }, 2000);
        }
    });
});


    let deseos = JSON.parse(localStorage.getItem('listaDeseos')) || [];

    const modalDeseos = document.getElementById("Deseos-Modal");
    const abrirDeseos = document.querySelector(".Abrir-Deseos");
    const cerrarDeseos = document.getElementById("Cerrar-Deseos");
    const listaDeseos = document.getElementById("Lista-Deseos");

    abrirDeseos.onclick = () => modalDeseos.style.display = "block";
    cerrarDeseos.onclick = () => modalDeseos.style.display = "none";
    window.onclick = e => { if (e.target == modalDeseos) modalDeseos.style.display = "none"; }

    function guardarListaDeseos() {
        localStorage.setItem('listaDeseos', JSON.stringify(deseos));
    }

    function agregarADeseos(id, nombre, precio, imagen) {
        if (!deseos.find(p => p.id === id)) {
            deseos.push({ id, nombre, precio, imagen });
            guardarListaDeseos();
            actualizarListaDeseos();
        }
    }

    function eliminarDeseo(id) {
        deseos = deseos.filter(p => p.id !== id);
        guardarListaDeseos();
        actualizarListaDeseos();
    }

    function actualizarListaDeseos() {
        listaDeseos.innerHTML = '';
        deseos.forEach(producto => {
            const li = document.createElement("li");
            li.style.display = "flex";
            li.style.justifyContent = "space-between";
            li.style.alignItems = "center";
            li.style.marginBottom = "10px";

            const izquierda = document.createElement("div");
            izquierda.style.display = "flex";
            izquierda.style.alignItems = "center";
            izquierda.style.gap = "10px";

            const img = document.createElement("img");
            img.src = producto.imagen;
            img.alt = producto.nombre;
            img.style.width = "90px";
            img.style.height = "90px";
            img.style.objectFit = "cover";

            const info = document.createElement("div");
            info.innerHTML = `<strong>${producto.nombre}</strong><br>$${producto.precio}`;

            izquierda.appendChild(img);
            izquierda.appendChild(info);

            const eliminarBtn = document.createElement("button");
            eliminarBtn.textContent = "Borrar";
            eliminarBtn.style.backgroundColor = "#FFF";
            eliminarBtn.style.color = "#000";
            eliminarBtn.style.border = "none";
            eliminarBtn.style.padding = "4px 8px";
            eliminarBtn.style.cursor = "pointer";
            eliminarBtn.onclick = () => eliminarDeseo(producto.id);

            li.appendChild(izquierda);
            li.appendChild(eliminarBtn);
            listaDeseos.appendChild(li);
        });
    }

    document.querySelectorAll('.Favorito').forEach(boton => {
    boton.addEventListener('click', function (e) {
        e.preventDefault();
        const id = boton.getAttribute('data-id');
        const nombre = boton.closest('.Producto').querySelector('.Nombre').textContent;
        const precio = parseFloat(boton.closest('.Producto').querySelector('.Precio').textContent.replace('$', ''));
        const imagen = boton.closest('.Producto').querySelector('img').src;

        boton.classList.toggle("activo");

        if (boton.classList.contains("activo")) {
            agregarADeseos(id, nombre, precio, imagen);
        } else {
            eliminarDeseo(id);
        }
    });
});


    actualizarListaDeseos();