
CREATE TABLE subscriptions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  asaas_customer_id TEXT,
  asaas_subscription_id TEXT,
  plan_type TEXT NOT NULL,
  status TEXT NOT NULL,
  amount REAL NOT NULL,
  billing_cycle TEXT NOT NULL,
  next_due_date DATE,
  payment_method TEXT,
  started_at DATETIME,
  canceled_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_subscriptions_user_id ON subscriptions(user_id);
CREATE INDEX idx_subscriptions_asaas_subscription_id ON subscriptions(asaas_subscription_id);
CREATE INDEX idx_subscriptions_status ON subscriptions(status);

CREATE TABLE subscription_invoices (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  subscription_id INTEGER NOT NULL,
  asaas_payment_id TEXT,
  amount REAL NOT NULL,
  status TEXT NOT NULL,
  due_date DATE,
  payment_date DATETIME,
  invoice_url TEXT,
  bank_slip_url TEXT,
  pix_qr_code TEXT,
  pix_copy_paste TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_subscription_invoices_subscription_id ON subscription_invoices(subscription_id);
CREATE INDEX idx_subscription_invoices_asaas_payment_id ON subscription_invoices(asaas_payment_id);
