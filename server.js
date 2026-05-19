
const app = require('fastify')
const fastifyStatic = require('@fastify/static')
const path = require('path')

const fastify = app()

fastify.register(fastifyStatic, {
  root: path.join(process.cwd(), './dist/Fade-Front/browser'),
  prefix: '/',
  wildcard: false
})

fastify.get('/*', (req, res) => {
    res.sendFile('index.html')
})

fastify.listen({port: 7070, host: '0.0.0.0'}, () => {
    console.log('Servidor iniciando as ' + new Date().toLocaleTimeString() + ', na porta 7070')
})
