import { createServer } from 'node:http';
import { genSchema } from './schema';
import { createYoga } from 'graphql-yoga';
import plugins from './envelop';
import { getMeshSDK } from '../.mesh';

const yogaPort = 4000;

(async () => {
  const schema = await genSchema();
  const meshSDK = getMeshSDK();
  const yoga = createYoga({
    schema,
    plugins,
    context: (initialContext) => ({
      ...initialContext,
      meshSDK,
    }),
  });
  const server = createServer(yoga);

  server.listen(yogaPort, () => {
    console.log(`Server is listening at http://localhost:${yogaPort}/graphql`);
  });
})();
