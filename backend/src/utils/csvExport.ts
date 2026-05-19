import { Parser } from 'json2csv';

export const convertToCSV = (data: any[], fields: string[]): string => {
  const json2csvParser = new Parser({ fields });
  return json2csvParser.parse(data);
};
