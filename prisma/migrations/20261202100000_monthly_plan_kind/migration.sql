-- Monthly subscription to one certification (its own migration: a value
-- added to an enum can only be used once committed).
ALTER TYPE "PlanKind" ADD VALUE 'monthly';
