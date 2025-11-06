"use client"

import type { PaymentInfo } from "@/types/user"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface PaymentInfoCardProps {
  payment: PaymentInfo
}

export function PaymentInfoCard({ payment }: PaymentInfoCardProps) {
  const statusColor = {
    completed: "bg-green-100 text-green-800",
    pending: "bg-yellow-100 text-yellow-800",
    failed: "bg-red-100 text-red-800",
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-lg">{payment.courseName}</CardTitle>
        <Badge className={statusColor[payment.status]}>
          {payment.status === "completed" && "To'landi"}
          {payment.status === "pending" && "Kutilmoqda"}
          {payment.status === "failed" && "Muvaffaqiyatsiz"}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Summa</p>
            <p className="font-semibold">
              {payment.amount} {payment.currency}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">To'lov sanasi</p>
            <p className="font-semibold">{new Date(payment.paymentDate).toLocaleDateString("uz-UZ")}</p>
          </div>
        </div>

        <div className="pt-2 border-t">
          <p className="text-sm text-muted-foreground">Keyingi to'lov</p>
          <p className="font-semibold text-primary">{new Date(payment.nextPaymentDate).toLocaleDateString("uz-UZ")}</p>
        </div>
      </CardContent>
    </Card>
  )
}
