while True:
    try:
        bill, tip = input(
            "What is the bill amount and the tip percentage? (Enter in the format: Bill price Tip percentage) "
        ).split()
        bill = float(bill)
        tip = float(tip)
        break
    except ValueError:
        print("Please enter two numbers separated by a space, e.g. '25 15'.")

converted_tip = tip / 100
tip_amount = bill * converted_tip
total_price = bill + tip_amount

print(f"Total Price : ${total_price:.2f} Tip Amount : ${tip_amount:.2f}")
