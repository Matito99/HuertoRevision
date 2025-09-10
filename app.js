document.addEventListener("DOMContentLoaded", () => {
  const path = window.location.pathname;

  // --- AUTH ---
  if (path.includes("auth.html")) {
    const loginForm = document.getElementById("login-form");
    const regForm = document.getElementById("register-form");
    const toggleLink = document.getElementById("toggle-link");
    const toggleText = document.getElementById("toggle-text");
    const formTitle = document.getElementById("form-title");

    function toggleForms() {
      if (loginForm.style.display !== "none") {
        loginForm.style.display = "none";
        regForm.style.display = "block";
        formTitle.textContent = "Crear Cuenta";
        toggleText.innerHTML = '¿Ya tienes cuenta? <a href="#" id="toggle-link">Inicia sesión</a>';
      } else {
        regForm.style.display = "none";
        loginForm.style.display = "block";
        formTitle.textContent = "Iniciar Sesión";
        toggleText.innerHTML = '¿No tienes cuenta? <a href="#" id="toggle-link">Regístrate aquí</a>';
      }

      const newToggleLink = document.getElementById("toggle-link");
      newToggleLink.addEventListener("click", (ev) => {
        ev.preventDefault();
        toggleForms();
      });
    }

    toggleLink.addEventListener("click", (e) => {
      e.preventDefault();
      toggleForms();
    });

    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("login-username").value.trim();
      const password = document.getElementById("login-password").value.trim();
      const users = JSON.parse(localStorage.getItem("huerto_users")) || [];
      const user = users.find(u => u.username === username && u.password === password);

      if (user) {
        localStorage.setItem("huerto_user", JSON.stringify(user));
        window.location.href = "index.html";
      } else {
        alert("Usuario o contraseña incorrectos");
      }
    });

    regForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("reg-name").value.trim();
      const lastname = document.getElementById("reg-lastname").value.trim();
      const username = document.getElementById("reg-username").value.trim();
      const password = document.getElementById("reg-password").value.trim();
      let users = JSON.parse(localStorage.getItem("huerto_users")) || [];

      if (users.find(u => u.username === username)) {
        alert("El usuario ya existe");
        return;
      }

      users.push({ name, lastname, username, password });
      localStorage.setItem("huerto_users", JSON.stringify(users));
      alert("Usuario registrado con éxito. Ahora puedes iniciar sesión.");

      regForm.reset();
      toggleForms();
    });
  }

  // --- LOGOUT ---
  const logoutBtn = document.getElementById("logout");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.removeItem("huerto_user");
      window.location.href = "auth.html";
    });
  }

  // --- INDEX ---
  if (path.includes("index.html")) {
    const currentUser = JSON.parse(localStorage.getItem("huerto_user"));
    if (!currentUser) {
      window.location.href = "auth.html";
      return;
    }

    const productos = [
      {id:1, nombre:"Lechuga", precio:800, img:"https://santaisabel.vtexassets.com/arquivos/ids/163080-900-900?width=900&height=900&aspect=true", descripcion:"Lechuga fresca chilena de la región del Maule"},
      {id:2, nombre:"Tomate", precio:1200, img:"https://www.pehuenalimentos.cl/wp-content/uploads/2020/08/tomate.jpg", descripcion:"Tomate rojo chileno de la región de Coquimbo"},
      {id:3, nombre:"Zanahoria", precio:700, img:"https://greens.com.gt/wp-content/uploads/2020/04/Zanahoria_1.png", descripcion:"Zanahoria dulce chilena de la región del Bío-Bío"},
      {id:4, nombre:"Pepino", precio:900, img:"https://santaisabel.vtexassets.com/arquivos/ids/161033-900-900?width=900&height=900&aspect=true", descripcion:"Pepino fresco chileno de la región Metropolitana"},
      {id:5, nombre:"Pimentón", precio:1500, img:"https://jumbocl.vtexassets.com/arquivos/ids/368596-900-900?width=900&height=900&aspect=true", descripcion:"Pimentón chileno de la región de Valparaíso"},
      {id:6, nombre:"Papas Granel", precio:950, img:"https://santaisabel.vtexassets.com/arquivos/ids/506652-900-900?width=900&height=900&aspect=true", descripcion:"Papas chilenas de la región de Los Lagos"},
      {id:7, nombre:"Rúcula", precio:1100, img:"https://santaisabel.vtexassets.com/arquivos/ids/524364-900-900?width=900&height=900&aspect=true", descripcion:"Rúcula chilena de la región del Maule"},
      {id:8, nombre:"Cebolla", precio:600, img:"https://www.pehuenalimentos.cl/wp-content/uploads/2020/04/cebolla-nueva.webp", descripcion:"Cebolla chilena de la región de O’Higgins"},
      {id:9, nombre:"Ajo", precio:500, img:"https://www.frutasbosquemar.cl/wp-content/uploads/2020/06/Garlic-PNG-Clipart.png", descripcion:"Ajo chileno de la región de Coquimbo"},
      {id:10, nombre:"Limón", precio:1200, img:"https://santaisabel.vtexassets.com/arquivos/ids/161021-900-900?width=900&height=900&aspect=true", descripcion:"Limón chileno de la región de Atacama"},
      {id:11, nombre:"Repollo", precio:900, img:"https://santaisabel.vtexassets.com/arquivos/ids/163622-900-900?width=900&height=900&aspect=true", descripcion:"Repollo chileno de la región de Ñuble"},
      {id:12, nombre:"Palta", precio:1300, img:"https://santaisabel.vtexassets.com/arquivos/ids/171937-900-900?width=900&height=900&aspect=true", descripcion:"Palta chilena de la región de Valparaíso"}
    ];

    const productosContainer = document.getElementById("product-grid");
    const carrito = JSON.parse(localStorage.getItem("huerto_carrito")) || [];

    // Render productos
    function renderProductos() {
      productosContainer.innerHTML = "";
      productos.forEach(prod => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
          <img src="${prod.img}" alt="${prod.nombre}">
          <h3>${prod.nombre}</h3>
          <p class="desc">${prod.descripcion}</p>
          <p class="price">$${prod.precio}</p>
          <button class="btn-agregar" data-id="${prod.id}">Agregar al carrito</button>
        `;
        productosContainer.appendChild(card);
      });

      // Botón Agregar al carrito
      document.querySelectorAll(".btn-agregar").forEach(btn => {
        btn.addEventListener("click", () => {
          const prodId = parseInt(btn.dataset.id);
          const producto = productos.find(p => p.id === prodId);
          const itemEnCarrito = carrito.find(i => i.id === prodId);

          if (itemEnCarrito) {
            itemEnCarrito.cantidad += 1;
          } else {
            carrito.push({ ...producto, cantidad: 1 });
          }
          localStorage.setItem("huerto_carrito", JSON.stringify(carrito));
          renderCarrito();
        });
      });
    }

    // Render carrito
    const cartBody = document.getElementById("cart-body");
    const cartTotal = document.getElementById("cart-total");
    const finalizarBtn = document.getElementById("finalizar");

    function renderCarrito() {
      cartBody.innerHTML = "";
      let total = 0;
      carrito.forEach((item, index) => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;

        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${item.nombre}</td>
          <td>
            <button class="btn-menos" data-index="${index}">-</button>
            <span>${item.cantidad}</span>
            <button class="btn-mas" data-index="${index}">+</button>
          </td>
          <td>$${subtotal}</td>
          <td><button class="btn-eliminar" data-index="${index}">X</button></td>
        `;
        cartBody.appendChild(tr);
      });
      cartTotal.textContent = total;

      // Botones eliminar
      document.querySelectorAll(".btn-eliminar").forEach(btn => {
        btn.addEventListener("click", () => {
          const idx = parseInt(btn.dataset.index);
          carrito.splice(idx, 1);
          localStorage.setItem("huerto_carrito", JSON.stringify(carrito));
          renderCarrito();
        });
      });

      // Botones +
      document.querySelectorAll(".btn-mas").forEach(btn => {
        btn.addEventListener("click", () => {
          const idx = parseInt(btn.dataset.index);
          carrito[idx].cantidad++;
          localStorage.setItem("huerto_carrito", JSON.stringify(carrito));
          renderCarrito();
        });
      });

      // Botones -
      document.querySelectorAll(".btn-menos").forEach(btn => {
        btn.addEventListener("click", () => {
          const idx = parseInt(btn.dataset.index);
          if (carrito[idx].cantidad > 1) {
            carrito[idx].cantidad--;
          }
          localStorage.setItem("huerto_carrito", JSON.stringify(carrito));
          renderCarrito();
        });
      });
    }

    finalizarBtn.addEventListener("click", () => {
      if (carrito.length === 0) {
        alert("Tu carrito está vacío");
        return;
      }
      alert("¡Pago realizado con éxito!\nTotal: " + carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0));
      carrito.length = 0;
      localStorage.removeItem("huerto_carrito");
      renderCarrito();
    });

    renderProductos();
    renderCarrito();
  }

  // --- PERFIL ---
  if (path.includes("perfil.html")) {
    const currentUser = JSON.parse(localStorage.getItem("huerto_user"));
    if (!currentUser) {
      window.location.href = "auth.html";
    } else {
      const perfilBox = document.getElementById("perfil-box");
      const randomId = Math.floor(Math.random() * 70) + 1; // foto aleatoria
      perfilBox.innerHTML = `
        <img src="https://i.pravatar.cc/150?img=${randomId}" alt="Foto de ${currentUser.name}">
        <p><strong>Nombre:</strong> ${currentUser.name}</p>
        <p><strong>Apellido:</strong> ${currentUser.lastname}</p>
        <p><strong>Usuario:</strong> ${currentUser.username}</p>
      `;
    }
  }
});
