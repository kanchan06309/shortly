from app.services.shortener import generate_short_code

def test_short_code_length_and_charset():
    code = generate_short_code(8)
    assert len(code) == 8
    assert code.isalnum()
