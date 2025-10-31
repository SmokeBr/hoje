const express = require('express');
const path = require('path');
const app = express();
const app_path = '/dist/incident-management-web';

// app.set('trust proxy', true);
app.use(express.static(`${__dirname}${app_path}`));
app.get("/*", (req, res) => {
  res.sendFile(path.join(`${__dirname}${app_path}/index.html`));
});

const port = process.env.PORT || 8000;

app.listen(port, () => console.log(`Angular app running on port: ${port}`));
