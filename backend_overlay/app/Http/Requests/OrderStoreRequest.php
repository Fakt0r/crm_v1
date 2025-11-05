<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class OrderStoreRequest extends FormRequest
{
    public function authorize(): bool { return true; }
    public function rules(): array {
        return [
            'client_id' => ['nullable','integer','exists:clients,id'],
            'number' => ['nullable','string','max:64'],
            'title' => ['nullable','string','max:255'],
            'description' => ['nullable','string'],
            'status_id' => ['nullable','integer','exists:statuses,id'],
            'due_date' => ['nullable','date'],
            'priority' => ['nullable','string','max:32'],
            'price_total' => ['nullable','numeric'],
            'currency' => ['nullable','string','max:8'],
        ];
    }
}
