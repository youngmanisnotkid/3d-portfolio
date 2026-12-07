---
title: Healthy-pleasure food classifier from item names
year: 2026
role: Team of 4 · data preprocessing and sampling
tags: [Python, TF-IDF, logistic regression, SVM]
---

Using only the item names on card receipts, we compared whether keyword rules or trained models pick out "healthy pleasure" foods more accurately.

| Step | Size |
| --- | --- |
| All item rows | 8.53M |
| Food only | 3.74M |
| Unique item names | 1.40M |
| Unique names after normalising | 760K |
| Channel-stratified sample | 1,000 |
| Labels I wrote myself | 200 |

- The 7 cleaning rules were designed with teammates and Claude
- I set the exception that keeps health labels such as "zero" and "0kcal", and confirmed **zero** were lost
- Test MCC was 0.77 for keywords vs 0.67 for logistic regression, but with only 15 positive labels we did not call the difference
