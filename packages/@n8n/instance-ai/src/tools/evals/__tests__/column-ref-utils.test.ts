import {
	collectStrings,
	extractDirectJsonColumnRefs,
	extractJsonColumnRefs,
} from '../column-ref-utils';

describe('column-ref-utils', () => {
	describe('collectStrings', () => {
		it('walks nested objects and arrays', () => {
			const v = { a: 'x', b: ['y', { c: 'z' }] };
			expect(collectStrings(v).sort()).toEqual(['x', 'y', 'z']);
		});
	});

	describe('extractJsonColumnRefs', () => {
		it('extracts $json.field references', () => {
			expect(extractJsonColumnRefs('hello {{ $json.user_query }}')).toEqual(['user_query']);
		});
		it('extracts item.json.field references', () => {
			expect(extractJsonColumnRefs('{{ item.json.expected_response }}')).toEqual([
				'expected_response',
			]);
		});
		it('extracts .item.json.field references', () => {
			expect(extractJsonColumnRefs('$input.item.json.input_text')).toEqual(['input_text']);
		});
		it('dedupes across patterns', () => {
			expect(extractJsonColumnRefs('$json.x and item.json.x')).toEqual(['x']);
		});
		it('returns [] when no patterns match', () => {
			expect(extractJsonColumnRefs('plain text {{ $now }}')).toEqual([]);
		});
	});

	describe('extractDirectJsonColumnRefs', () => {
		it('extracts direct $json and $input.item.json references', () => {
			expect(
				extractDirectJsonColumnRefs(
					'{{ $json.user_query }} and {{ $input.item.json.context }}',
				).sort(),
			).toEqual(['context', 'user_query']);
		});

		it('ignores named-node refs', () => {
			expect(extractDirectJsonColumnRefs("{{ $('Voice').item.json.text }}")).toEqual([]);
		});
	});
});
