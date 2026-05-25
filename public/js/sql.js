
const detalle = document.getElementById("detalle");
const mine = document.getElementById('mine');
const mapa = document.getElementById("mapa");
const resultados = document.getElementById("resultados");


const loginBtn = document.getElementById("loginBtn");
const regBtn = document.getElementById("regBtn");
const postBtn = document.getElementById("postBtn");
const btnTodas = document.getElementById("btnTodas");
const btnPerdidas = document.getElementById("btnPerdidas");
const btnEncontradas = document.getElementById("btnEncontradas");
const searchBtn = document.getElementById("searchBtn");


const loginCorreo = document.getElementById("loginCorreo");
const loginPass = document.getElementById("loginPass");
const regCorreo = document.getElementById("regCorreo");
const regPass = document.getElementById("regPass");

const nombre = document.getElementById("nombre");
const especie = document.getElementById("especie");
const raza = document.getElementById("raza");
const color = document.getElementById("color");
const tamano = document.getElementById("tamano");
const estado = document.getElementById("estado");
const ubicacion = document.getElementById("ubicacion");
const localidad = document.getElementById("localidad");
const barrio = document.getElementById("barrio");
const descripcion = document.getElementById("descripcion");
const contacto = document.getElementById("contacto");

const b_especie = document.getElementById("b_especie");
const b_raza = document.getElementById("b_raza");
const b_color = document.getElementById("b_color");


function mostrar(vista) {
  document.querySelectorAll("div").forEach(d => d.style.display = "none");
  document.getElementById(vista).style.display = "block";
}


async function cargarMapaInicial(){
  const res = await fetch('/test');
  const data = await res.json();
  pintar(data);
}


loginBtn.onclick = async () => {
  const res = await fetch('/test/login', {
    method: 'POST',
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({
      correo: loginCorreo.value,
      contrasena: loginPass.value
    })
  });
  
 
  const msg = await res.text();
  if(msg === "ok"){
    mostrar('mapaView');
    cargarMapaInicial(); 
  } else {
    alert("Datos incorrectos");
  }
};


async function deleteFound(id){
  const mail = document.getElementById("mail");
  console.log(id);
  const res = await fetch('/test/deleteFound', {
    method: 'DELETE',
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({
      correo: mail.value,
      idMascota: id
    })
  });
  const msg = await res.text();
  alert(msg);
 }


regBtn.onclick = async () => {
  
  await fetch('/test/register', {
    method: 'POST',
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({
      correo: regCorreo.value,
      contrasena: regPass.value
    })
  });


  alert("Cuenta creada");
};


postBtn.onclick = async () => {

  const data = {
    nombre: nombre.value,
    especie: especie.value,
    raza: raza.value,
    color: color.value,
    tamano: tamano.value,
    estado: estado.value,
    ubicacion: ubicacion.value,
    localidad: localidad.value,
    barrio: barrio.value,
    descripcion: descripcion.value,
    contacto: contacto.value,
    fecha: new Date().toLocaleDateString()
  };

  try {
    await addDoc(collection(window.db, 'reportes'), {
      ...data,
      timestamp: new Date()
    });
    alert('Reporte guardado');
  } catch (e) {
    console.error('Error Firebase:', e);
    alert('Error al guardar');
  }
};


async function mostrarDetalle(m,type){
  mostrar('detalleView');

  try {
    const res = await fetch(`/test/${m.id}/${type}`);
    const data = await res.json();
    console.log(data.nombre)

    if(!data || !data.id){
      detalle.innerHTML = "No se encontraron datos";
      return;
    }
    if(type=="Found"){
    detalle.innerHTML = `
      <h3>Detalle de la mascota</h3>

      <b>Responde a:</b> ${data.nombre} <br><br>
      <b>Reportado por:</b> ${data.reportado_por} <br><br>
      <b>Especie:</b> ${data.especie} <br><br>
      <b>Raza:</b> ${data.raza} <br><br>
      <b>Estado:</b> ${data.estado_animal} <br><br>
      <b>Fecha:</b> ${data.fecha || 'No registrada'} <br><br>
      <b>Ubicación:</b> ${data.lugar} - ${data.localidad} - ${data.barrio} <br><br>
      <b>Color:</b> ${data.color} <br><br>
      <b>Esta en casa:</b> ${data.esta_en_casa} <br><br>
      <b>Descripcion:</b> ${data.descripcion_evento} <br><br>
      <button id="btnitsmine" onclick=(itsMine(${m.id}))>Es mio</button><br><br>


      <b>Contacto:</b> ${data.contacto}
    `;
  }
  else if(type=="losses"){
    detalle.innerHTML = `
      <h3>Detalle de la mascota</h3>

      <b>Responde a:</b> ${data.nombre} <br><br>
      <b>Reportado por:</b> ${data.reportado_por} <br><br>
      <b>Especie:</b> ${data.especie} <br><br>
      <b>Raza:</b> ${data.raza} <br><br>
      <b>Fecha:</b> ${data.fecha || 'No registrada'} <br><br>
      <b>Ubicación:</b> ${data.lugar} - ${data.localidad} - ${data.barrio} <br><br>
      <b>Color:</b> ${data.color} <br><br>
      <b>Descripcion:</b> ${data.descripcion_evento} <br><br>

      <b>Contacto:</b> ${data.contacto}
    `;
  }

    detalle.style.display = "block";
  } catch (error) {
    console.error(error);
    detalle.innerHTML = "Error cargando detalle";
  }
}


function pintar(data,type) {
  mapa.innerHTML = "";

  data.losses.forEach(m => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span style="width:10px;height:10px;background:red;display:inline-block;border-radius:50%;margin-right:10px;"></span>
      ${m.nombre} - ${m.localidad}
    `;
    li.onclick = () => mostrarDetalle({ id: m.id },"losses");
    mapa.appendChild(li);
  });

  data.Found.forEach(m => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span style="width:10px;height:10px;background:green;display:inline-block;border-radius:50%;margin-right:10px;"></span>
      ${m.nombre} - ${m.localidad}
    `;
    li.onclick = () => mostrarDetalle({ id: m.id },"Found");
    mapa.appendChild(li);
  });
}

btnTodas.onclick = async () => {
  const res = await fetch('/test');
  pintar(await res.json(),"all");
};

function itsMine(id){
  mostrar("Itsmine");
  mine.innerHTML = `
      <h3>Danos tus datos</h3>
     Correo:<br>
     <input id="mail"><br><br>
     <button onclick=(deleteFound(${id}))>Enviar</button><br><br>
    `;
    mine.style.display = "block";
};

btnPerdidas.onclick = async () => {
  const res = await fetch('/test/perdidas');
  const data = await res.json();
  console.log(data);
  pintar({ losses: data, Found: [] },"losses");
};

btnEncontradas.onclick = async () => {
  const res = await fetch('/test/encontradas');
  const data = await res.json();
  console.log(data);
  pintar({ losses: [] , Found: data },"Found");
};

searchBtn.onclick = async () => {

  const res = await fetch(
    `/test/search?especie=${b_especie.value}&raza=${b_raza.value}&color=${b_color.value}`
  );

  const data = await res.json();

  resultados.innerHTML = "";

  data.losses.forEach(m => {
    const li = document.createElement("li");
    li.textContent = `${m.nombre} - Perdida`;
    li.onclick = () => mostrarDetalle(
      { id: m.id },
      "losses"
    );

    resultados.appendChild(li);
  });

  data.Found.forEach(m => {
    const li = document.createElement("li");
    li.textContent = `${m.nombre} - Encontrada`;
    li.onclick = () => mostrarDetalle(
      { id: m.id },
      "Found"
    );

    resultados.appendChild(li);
  });

};
async function ejecutarETL() {
  try {
   
    const snapshot = await getDocs(collection(window.db, 'reportes'));
    
    let migrados = 0;
    
    for (const documento of snapshot.docs) {
      const reporte = documento.data();
      
      
      if (reporte.migrado) continue;

    
      const res = await fetch('/test/etl', {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reporte)
      });

      await updateDoc(doc(window.db, 'reportes', documento.id), {
        migrado: true
      });

      migrados++;
    }

    alert(`ETL ejecutado: ${migrados} reportes migrados`);
  } catch (e) {
    console.error('Error ETL:', e);
    alert('Error en ETL');
  }
}

mostrar('loginView');