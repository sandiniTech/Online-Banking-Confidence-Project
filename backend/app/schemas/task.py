from enum import Enum


class TaskType(str, Enum):
    LOGIN = "login"
    BALANCE = "balance"
    BENEFICIARY = "beneficiary"
    TRANSFER = "transfer"
    OTP = "otp"
    BILL_PAYMENT = "bill_payment"