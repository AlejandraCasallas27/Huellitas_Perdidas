const pool = require('../services/mysql.service');

function Salt() {
  const character = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let salt = '';
  for (let i = 0; i < 4; i++) {
    salt += character[Math.floor(Math.random() * character.length)];
  }
  return salt;
}
function hash(Text) {
  const salt = Salt();
  const textsalt = Text + salt;
  const hash = textsalt.split('').map(char => {
    if (char >= 'a' && char <= 'z') {
      return String.fromCharCode(((char.charCodeAt(0) - 97 + 3) % 26) + 97);
    }
    if (char >= 'A' && char <= 'Z') {
      return String.fromCharCode(((char.charCodeAt(0) - 65 + 3) % 26) + 65);
    }
    if (char >= '0' && char <= '9') {
      return String.fromCharCode(((char.charCodeAt(0) - 48 + 3) % 10) + 48);
    }
    return char;
  }).join('');

  return hash + ':' + salt;
}
function verify(Text, hashsave) {
  const salt = hashsave.split(':')[1];
  const textSalt = Text + salt;
  const hash = textSalt.split('').map(char => {
    if (char >= 'a' && char <= 'z') {
      return String.fromCharCode(((char.charCodeAt(0) - 97 + 3) % 26) + 97);
    }
    if (char >= 'A' && char <= 'Z') {
      return String.fromCharCode(((char.charCodeAt(0) - 65 + 3) % 26) + 65);
    }
    if (char >= '0' && char <= '9') {
      return String.fromCharCode(((char.charCodeAt(0) - 48 + 3) % 10) + 48);
    }
    return char;
  }).join('');

  return (hash + ':' + salt) === hashsave;
}

exports.login = async (req, res) => {
  try {
    const { correo, contrasena } = req.body;

    const [rows] = await pool.query("SELECT contrasena FROM usuarios WHERE correo = ?", [correo]);

    if(rows.length>0){
    const passDB = rows[0].contrasena;
    if(verify(contrasena,passDB)){
       res.send("ok");
    }
    else{
      res.send("Error");
    }
    }
  } catch (err) {
    console.error("ERROR LOGIN:", err);
    res.status(500).send(err.message);
  }
};

exports.register = async (req, res) => {
  const { correo, contrasena } = req.body;
  try {
    await pool.query(
      "INSERT INTO usuarios (correo, contrasena) VALUES (?, ?)",
      [correo, hash(contrasena)]
    );

    res.send("usuario creado");

  } catch (err) {
    console.error(err);
    res.status(500).send(err);
  }
};

exports.getAll = async (req, res) => {
  try {
   const [losses] = await pool.query(`
  SELECT mp.*, m.nombre, m.especie, m.raza, m.color, m.foto
  FROM mascotas_perdidas mp
  JOIN mascotas m ON mp.id_mascota = m.id
`);
   const [Found] = await pool.query(`
  SELECT me.*, m.nombre, m.especie, m.raza, m.color, m.foto
  FROM mascotas_encontradas me
  JOIN mascotas m ON me.id_mascota = m.id
`);

    res.json({
      losses,
      Found
    });

  } catch (err) {
    res.status(500).json(err);
  }
};


exports.getLosses = async (req, res) => {
  try {
    const [losses] = await pool.query(`
      SELECT mp.*, m.nombre, m.especie, m.raza, m.color, m.foto
      FROM mascotas_perdidas mp
      JOIN mascotas m ON mp.id_mascota = m.id
    `);
    res.json(losses);
  } catch (err) {
    res.status(500).json(err);
  }
};


exports.getFound = async (req, res) => {
  try {
    const [Found] = await pool.query(`
      SELECT me.*, m.nombre, m.especie, m.raza, m.color, m.foto
      FROM mascotas_encontradas me
      JOIN mascotas m ON me.id_mascota = m.id
    `);
    res.json(Found);
  } catch (err) {
    res.status(500).json(err);
  }
};

exports.search = async (req, res) => {
  const { especie, raza, color} = req.query;

  try {

    const [losses] = await pool.query(`
      SELECT 
        mp.*,
        m.nombre,
        m.especie,
        m.raza,
        m.color,
        m.foto
      FROM mascotas_perdidas mp
      JOIN mascotas m ON mp.id_mascota = m.id
      WHERE m.especie LIKE ?
      AND m.raza LIKE ?
      AND m.color LIKE ?
    `, [
      `%${especie || ""}%`,
      `%${raza || ""}%`,
      `%${color || ""}%`
    ]);

    const [Found] = await pool.query(`
      SELECT 
        me.*,
        m.nombre,
        m.especie,
        m.raza,
        m.color,
        m.foto
      FROM mascotas_encontradas me
      JOIN mascotas m ON me.id_mascota = m.id
      WHERE m.especie LIKE ?
      AND m.raza LIKE ?
      AND m.color LIKE ?
    `, [
      `%${especie || ""}%`,
      `%${raza || ""}%`,
      `%${color || ""}%`
    ]);

    res.json({
      losses,
      Found
    });

  } catch (err) {
    console.error(err);
    res.status(500).send(err.message);
  }
};
// DETALLE
exports.getById = async (req, res) => {
  try {
  const [rows] = await pool.query(`
  SELECT me.*, m.nombre, m.especie, m.raza, m.color, m.foto,
         u.nombre AS encontrado_por
  FROM mascotas_encontradas me
  JOIN mascotas m ON me.id_mascota = m.id
  JOIN usuarios u ON me.id_usuario = u.id
  WHERE me.id = ?
`, [req.params.id]);

    res.json(rows[0] || {});
  } catch (err) {
    res.status(500).send(err);
  }
};


exports.deleteFound = async (req, res) => {
  try {
    const { correo, idMascota} = req.body;
const [id_dueno] = await pool.query('SELECT id FROM usuarios WHERE correo = ? ',correo);
const [id_found] = await pool.query('SELECT * FROM mascotas_encontradas WHERE id = ?',idMascota);
const [row] = await pool.query(
  `INSERT INTO entregas
  (id_dueno, id_encontrador, id_mascota, fecha_entrega, observaciones)
  VALUES (?, ?, ?, ?, ?)`,
  [
    id_dueno[0].id,
    id_found[0].id_usuario,
    id_found[0].id_mascota,
    new Date(),
    'Pendiente de entrega||'
  ]
);
const [result] = await pool.query('DELETE FROM mascotas_encontradas WHERE id = ?',idMascota);
res.send("Entrega creada correctamente");
  } catch (err) {
    res.status(500).send(err);
  }
};

exports.getByIdFound = async (req, res) => {
  try {
  const [rows] = await pool.query(`
  SELECT me.*, m.nombre, m.especie, m.raza, m.color, m.foto,
         u.nombre AS reportado_por
  FROM mascotas_encontradas me
  JOIN mascotas m ON me.id_mascota = m.id
  JOIN usuarios u ON me.id_usuario = u.id
  WHERE me.id = ?
`, [req.params.id]);

    res.json(rows[0] || {});
  } catch (err) {
    res.status(500).send(err);
  }
};

exports.getByIdLosses = async (req, res) => {
  try {
 const [rows] = await pool.query(`
  SELECT mp.*, m.nombre, m.especie, m.raza, m.color, m.foto,
         u.nombre AS reportado_por
  FROM mascotas_perdidas mp
  JOIN mascotas m ON mp.id_mascota = m.id
  JOIN usuarios u ON mp.id_usuario = u.id
  WHERE mp.id = ?
`, [req.params.id]);

    res.json(rows[0] || {});
  } catch (err) {
    res.status(500).send(err);
  }
};
exports.create = async (req, res) => {
  const {
    nombre,
    especie,
    raza,
    color,
    tamano,
    estado,
    ubicacion,
    localidad,
    barrio,
    descripcion,
    contacto,
    fecha
  } = req.body;

  try {

    const [mascota] = await pool.query(
      `INSERT INTO mascotas
      (
        nombre,
        especie,
        raza,
        color,
        tamano,
        descripcion
      )
      VALUES (?, ?, ?, ?, ?, ?)`,
      [
        nombre,
        especie,
        raza,
        color,
        tamano,
        descripcion
      ]
    );

    const idMascota = mascota.insertId;

    const idUsuario = 1;

    const hora = new Date().toTimeString().split(' ')[0];

    if (estado === "Perdida") {

      await pool.query(
        `INSERT INTO mascotas_perdidas
        (
          id_usuario,
          id_mascota,
          lugar,
          localidad,
          barrio,
          fecha,
          hora,
          contacto,
          descripcion_evento
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          idUsuario,
          idMascota,
          ubicacion,
          localidad,
          barrio,
          fecha,
          hora,
          contacto,
          descripcion
        ]
      );

    } else {

      await pool.query(
        `INSERT INTO mascotas_encontradas
        (
          id_usuario,
          id_mascota,
          lugar,
          localidad,
          barrio,
          fecha,
          hora,
          contacto,
          estado_animal,
          esta_en_casa,
          descripcion_evento
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          idUsuario,
          idMascota,
          ubicacion,
          localidad,
          barrio,
          fecha,
          hora,
          contacto,
          "desconocido",
          false,
          descripcion
        ]
      );
    }

    res.send("Publicado con éxito");

  } catch (err) {
    console.error(err);
    res.status(500).send(err.message);
  }
};


exports.etl = async (req, res) => {
  const {
    nombre, especie, raza, color, tamano,
    descripcion, estado, ubicacion, localidad,
    barrio, contacto, fecha
  } = req.body;

  try {
    const [existe] = await pool.query(
      'SELECT id FROM mascotas WHERE nombre = ? AND especie = ? AND raza = ?',
      [nombre, especie, raza]
    );

    let idMascota;

    if (existe.length > 0) {
      idMascota = existe[0].id;
    } else {
      const [mascota] = await pool.query(
        `INSERT INTO mascotas (nombre, especie, raza, color, tamano, descripcion)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [nombre, especie, raza, color, tamano, descripcion]
      );
      idMascota = mascota.insertId;
    }

    const hora = new Date().toTimeString().split(' ')[0];

    if (estado.toLowerCase() === 'perdida') {
      await pool.query(
        `INSERT INTO mascotas_perdidas
         (id_usuario, id_mascota, lugar, localidad, barrio, fecha, hora, contacto, descripcion_evento)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [1, idMascota, ubicacion, localidad, barrio, fecha, hora, contacto, descripcion]
      );
    } else {
      await pool.query(
        `INSERT INTO mascotas_encontradas
         (id_usuario, id_mascota, lugar, localidad, barrio, fecha, hora, contacto, estado_animal, esta_en_casa, descripcion_evento)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [1, idMascota, ubicacion, localidad, barrio, fecha, hora, contacto, 'desconocido', false, descripcion]
      );
    }

    res.send('Cargado en MySQL');
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message);
  }
};