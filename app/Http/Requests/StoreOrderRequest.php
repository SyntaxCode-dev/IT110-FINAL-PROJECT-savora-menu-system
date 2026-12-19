<?php

namespace App\Http\Requests;

use App\Models\MenuItem;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator as ValidationValidator;

class StoreOrderRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'order_type' => ['required', Rule::in(['delivery', 'pickup'])],
            'delivery_address' => [
                'nullable',
                'string',
                'max:1000',
                Rule::requiredIf($this->input('order_type') === 'delivery'),
            ],
            'notes' => ['nullable', 'string', 'max:2000'],
            'items' => ['required', 'array', 'min:1'],
            'items.*.menu_item_id' => [
                'required',
                'integer',
                'exists:menu_items,id',
            ],
            'items.*.quantity' => ['required', 'integer', 'min:1', 'max:100'],
        ];
    }

    /**
     * @return array<callable(ValidationValidator): void>
     */
    public function after(): array
    {
        return [
            function (ValidationValidator $validator): void {
                if ($validator->errors()->hasAny(['items', 'items.*.menu_item_id', 'items.*.quantity'])) {
                    return;
                }

                $menuItemIds = collect($this->input('items', []))
                    ->pluck('menu_item_id')
                    ->filter()
                    ->unique();

                $unavailableCount = MenuItem::query()
                    ->whereKey($menuItemIds)
                    ->where('is_available', false)
                    ->count();

                if ($unavailableCount > 0) {
                    $validator->errors()->add('items', 'One or more menu items are unavailable.');
                }
            },
        ];
    }
}
