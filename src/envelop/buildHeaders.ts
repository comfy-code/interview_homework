import { isAsyncIterable, type Plugin } from '@envelop/core';
import { v4 as uuid } from 'uuid';
import { ContextType } from '../types';
import { GraphQLError, getOperationAST, type ExecutionResult } from 'graphql';

const withRequestMetadata = (
  result: ExecutionResult,
  requestId: string
): ExecutionResult & { metadata: { requestId: string } } =>
  Object.assign({}, result, { metadata: { requestId } });

export const buildHeaders = (): Plugin<ContextType> => {
  return {
    onEnveloped({ context, extendContext }) {
      if (!context) {
        throw new Error('Request context is not available');
      }

      extendContext({
        client: context.request.headers.get('client'),
        requestId: uuid(),
      });
    },
    onExecute({ args, setResultAndStopExecution }) {
      const { client, requestId } = args.contextValue;
      const reject = (message: string) =>
        setResultAndStopExecution(
          withRequestMetadata({ errors: [new GraphQLError(message)] }, requestId)
        );

      if (client === null) {
        reject('Missing required client header');
        return;
      }

      const selectedOperation = getOperationAST(args.document, args.operationName);
      if (client === 'strata' && selectedOperation?.operation !== 'query') {
        reject('Only Strata queries are allowed');
        return;
      }

      return {
        onExecuteDone({ result, setResult }) {
          if (!isAsyncIterable(result)) {
            setResult(withRequestMetadata(result, requestId));
          }
        },
      };
    },
  };
};
