import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface DataTableProps {
  headers: string[];
  rows: string[][];
}

const DataTable = ({ headers, rows }: DataTableProps) => {
  return (
    <div className="rounded-lg border border-latte overflow-hidden shadow-soft">
      <Table>
        <TableHeader>
          <TableRow className="bg-cream hover:bg-cream">
            {headers.map((header, index) => (
              <TableHead
                key={index}
                className="font-semibold text-coffee-dark"
              >
                {header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row, rowIndex) => (
            <TableRow key={rowIndex} className="hover:bg-cream/50">
              {row.map((cell, cellIndex) => (
                <TableCell key={cellIndex} className="text-foreground">
                  {cell}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default DataTable;
