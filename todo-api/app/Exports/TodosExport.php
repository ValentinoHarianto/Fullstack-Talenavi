<?php

namespace App\Exports;

use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\WithStyles;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

class TodosExport implements FromCollection, WithHeadings, WithMapping, WithStyles
{
    protected $todos;
    protected $rowCount = 0;

    public function __construct($todos)
    {
        $this->todos = $todos;
    }

    public function collection()
    {
        $collection = collect($this->todos);
        
        $totalTodos = $collection->count();
        $totalTime = $collection->sum('time_tracked');
        
        $summary = new \stdClass();
        $summary->title = "TOTAL: {$totalTodos} todos";
        $summary->assignee = '';
        $summary->due_date = '';
        $summary->time_tracked = "Total: {$totalTime}";
        $summary->status = '';
        $summary->priority = '';
        
        $collection->push($summary);
        $this->rowCount = $collection->count();
        
        return $collection;
    }

    public function headings(): array
    {
        return [
            'Title',
            'Assignee',
            'Due Date',
            'Time Tracked',
            'Status',
            'Priority'
        ];
    }

    public function map($todo): array
    {
        return [
            $todo->title,
            $todo->assignee ?? '',
            isset($todo->due_date) ? date('Y-m-d', strtotime($todo->due_date)) : '',
            $todo->time_tracked,
            $todo->status ?? '',
            $todo->priority ?? ''
        ];
    }

    public function styles(Worksheet $sheet)
    {
        $sheet->getStyle('A1:F1')->getFont()->setBold(true);
        
        $lastRow = $this->rowCount + 1;
        $sheet->getStyle("A{$lastRow}:F{$lastRow}")->getFont()->setBold(true);
        $sheet->getStyle("A{$lastRow}:F{$lastRow}")->getFill()
            ->setFillType(\PhpOffice\PhpSpreadsheet\Style\Fill::FILL_SOLID)
            ->getStartColor()->setARGB('FFE0E0E0');
        
        return [];
    }
}