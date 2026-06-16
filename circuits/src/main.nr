fn main(age: u32, threshold: pub u32) {
    assert(age >= threshold);
}

#[test]
fn test_valid_age() {
    main(20, 18);
}

#[test(should_fail)]
fn test_invalid_age() {
    main(16, 18);
}
