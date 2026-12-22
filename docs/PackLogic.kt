package com.packmate4.logic

data class PackResult(
    val total: Int?,
    val errorMessage: String?
)

fun calculateSnackTotal(bagsText: String, piecesPerBagText: String): PackResult {
    val bags = bagsText.trim().toIntOrNull()
    val pieces = piecesPerBagText.trim().toIntOrNull()

    if (bags == null || pieces == null) {
        return PackResult(
            total = null,
            errorMessage = "กรุณากรอกจำนวนเต็ม 1–1,000 ทั้งสองช่อง"
        )
    }

    if (bags !in 1..1000 || pieces !in 1..1000) {
        return PackResult(
            total = null,
            errorMessage = "ค่าต้องอยู่ระหว่าง 1 ถึง 1,000 เท่านั้น"
        )
    }

    return PackResult(total = bags * pieces, errorMessage = null)
}
