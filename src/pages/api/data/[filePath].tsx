import path from 'path';
import { promises as fs } from 'fs';
import type { NextApiRequest, NextApiResponse } from 'next';

const HTTP_OK = 200;

const DataServer = async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // Find the absolute path of the json directory
  const jsonDataDir = path.join(process.cwd(), 'data/json');
  const { filePath } = req.query;
  const requestedFile = Array.isArray(filePath)
    ? filePath.join(',')
    : filePath ?? '';

  // Read the json data file
  // eslint-disable-next-line security/detect-non-literal-fs-filename -- Tracked in https://github.com/SysSU/syssu/issues/2 (input validation/allowlisting requires API behavior changes)
  const fileContents = await fs.readFile(
    `${jsonDataDir}/${requestedFile}.json`,
    'utf8'
  );
  const parsedData: unknown = JSON.parse(fileContents);

  // Return the content of the data file in json format
  res.status(HTTP_OK).json(parsedData);
};

export default DataServer;
