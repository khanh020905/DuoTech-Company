const { parse } = require('pg-connection-string');

module.exports = ({ env }) => {
  const connectionUrl = env('DATABASE_URL');
  
  if (!connectionUrl) {
    return {
      connection: {
        client: 'postgres',
        connection: {},
      },
    };
  }

  const config = parse(connectionUrl);

  return {
    connection: {
      client: 'postgres',
      connection: {
        host: config.host,
        port: config.port,
        database: config.database,
        user: config.user,
        password: config.password,
        ssl: env.bool('DATABASE_SSL', false) ? { rejectUnauthorized: false } : false,
      },
    },
  };
};
