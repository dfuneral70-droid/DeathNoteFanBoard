const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('.'));

let threads = [];

app.get('/api/threads', (req, res) => {
  res.json(threads);
});

app.post('/api/threads', (req, res) => {
  const { title, content, image } = req.body;
  const newThread = { title, content, image, created: Date.now(), posts: [] };
  threads.push(newThread);
  res.json(newThread);
});

app.post('/api/threads/:threadIndex/posts', (req, res) => {
  const { threadIndex } = req.params;
  const { content, image } = req.body;
  const newPost = { content, image, created: Date.now() };
  threads[threadIndex].posts.push(newPost);
  res.json(newPost);
});

app.delete('/api/threads/:threadIndex', (req, res) => {
  const { threadIndex } = req.params;
  threads.splice(threadIndex, 1);
  res.json({ success: true });
});

app.delete('/api/threads/:threadIndex/posts/:postIndex', (req, res) => {
  const { threadIndex, postIndex } = req.params;
  threads[threadIndex].posts.splice(postIndex, 1);
  res.json({ success: true });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
