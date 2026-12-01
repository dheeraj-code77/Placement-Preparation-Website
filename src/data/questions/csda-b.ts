import type { SeedModule } from "./types"

export const modules: SeedModule[] = [
  {
    slug: "csda-analytics-bi",
    title: "Data Analytics & Business Intelligence",
    description: "SQL analytics, ETL, data cleaning, dashboards and BI storytelling.",
    questions: [
      {
        text: "A monthly sales leaderboard is built with rnk = RANK() OVER (ORDER BY revenue DESC) and rn = ROW_NUMBER() OVER (ORDER BY revenue DESC). The top two rows have identical revenue, and the third row has less. Which output is correct for these three rows?",
        options: [
          "rnk is 1, 1, 3 across the three rows; rn is 1, 2, 3",
          "rnk is 1, 1, 2 across the three rows; rn is 1, 2, 3",
          "rnk is 1, 2, 3 across the three rows; rn is 1, 1, 3",
          "rnk is 1, 2, 3 across the three rows; rn is 1, 2, 3",
        ],
        correct: 0,
        explanation:
          "RANK gives tied rows the same rank and skips the positions they occupy, so the tied pair is 1, 1 and the third row is 3. ROW_NUMBER is a unique sequential counter that breaks ties arbitrarily, giving 1, 2, 3. Option 1 is tempting but its rnk column is DENSE_RANK behavior, where no positions are skipped after ties, and options 2 and 3 wrongly break the RANK tie or tie the ROW_NUMBER values.",
        difficulty: "ADVANCED",
      },
      {
        text: "monthly_revenue has exactly one row per month. Which query returns each month's revenue alongside the cumulative revenue from the first month through the current month?",
        options: [
          "SELECT month, revenue, SUM(revenue) OVER () AS running_total FROM monthly_revenue",
          "SELECT month, revenue, SUM(revenue) OVER (ORDER BY month) AS running_total FROM monthly_revenue",
          "SELECT month, revenue, SUM(revenue) OVER (ORDER BY month ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING) AS running_total FROM monthly_revenue",
          "SELECT month, revenue, SUM(revenue) OVER (PARTITION BY month ORDER BY revenue) AS running_total FROM monthly_revenue",
        ],
        correct: 1,
        explanation:
          "An ORDER BY with no explicit frame defaults to RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW, so option 1 accumulates every month up to and including the current one. The empty OVER() in option 0 has no ordering, so SUM(revenue) is the grand total repeated on every row. Option 2 defines a three-row moving window, and option 3 partitions by month, so each partition contains one row and the sum is just that month's revenue. Because the table has one row per month, the default RANGE frame is equivalent to ROWS here.",
        difficulty: "EXPERT",
      },
      {
        text: "orders(region, order_value, order_date) has one row per order. You must report each region's average order value computed only from 2024 orders, listing only regions whose 2024 average exceeds 500. Which query is correct?",
        options: [
          "SELECT region, AVG(order_value) FROM orders GROUP BY region HAVING AVG(order_value) > 500 AND order_date >= '2024-01-01'",
          "SELECT region, AVG(order_value) FROM orders WHERE AVG(order_value) > 500 GROUP BY region",
          "SELECT region, AVG(order_value) FROM orders WHERE order_date >= '2024-01-01' AND order_date < '2025-01-01' GROUP BY region HAVING AVG(order_value) > 500",
          "SELECT region, AVG(order_value) FROM orders GROUP BY region HAVING order_date >= '2024-01-01' AND AVG(order_value) > 500",
        ],
        correct: 2,
        explanation:
          "Row-level predicates belong in WHERE, which removes non-2024 orders before aggregation, while HAVING filters the aggregated groups, so option 2 restricts the input rows and then applies the 500 threshold to each region's average. Options 0 and 3 reference order_date inside HAVING, where standard SQL rejects a column that is neither grouped nor aggregated. Option 1 places an aggregate in WHERE, which is invalid because aggregates are computed during grouping, after WHERE has already filtered rows.",
        difficulty: "ADVANCED",
      },
      {
        text: "A reporting query chains three logical steps: deduplicate raw events, aggregate them per user, then keep users whose aggregate exceeds a threshold. The team wants each stage inspectable and the logic easy to test. Which implementation best fits?",
        options: [
          "One SELECT whose FROM clause nests the three transformations as subqueries three levels deep",
          "A correlated subquery in the SELECT list that re-runs the deduplication for every row produced",
          "A stored procedure with a cursor that processes rows one at a time into staging tables",
          "A WITH clause defining dedup AS (...) and per_user AS (...) followed by a final SELECT that filters per_user, so each stage is named and can be run on its own",
        ],
        correct: 3,
        explanation:
          "CTEs give each stage a name, keep the pipeline linear and readable, and let you SELECT from dedup or per_user alone to validate intermediate output, while the optimizer generally expands CTEs like subqueries, so clarity costs no performance. Option 0 is logically similar but buries the same logic three levels deep, which makes it hard to test and modify. Option 1 recomputes the deduplication for every row and scales badly, and option 2 trades set-based SQL for slow row-by-row processing.",
        difficulty: "ADVANCED",
      },
      {
        text: "You inherit a customer table for a retention study. It contains 6% duplicate rows, 0.2% impossible values such as age 214, and 30% missing income. Which cleaning strategy is soundest?",
        options: [
          "Remove duplicates with a verified key, fix or cap impossible ages under documented domain rules, and treat missing income deliberately, such as a missing indicator plus imputation, reporting how it was handled",
          "Drop every row with any missing field so the table is fully populated before analysis",
          "Replace missing income with 0, keep the duplicates, and recode age 214 as 21 because such rows are only 0.2% of the table",
          "Fill missing income with the column mean and remove outliers using 3-sigma limits computed on the mean-filled data",
        ],
        correct: 0,
        explanation:
          "Duplicates and impossible values have objective, verifiable fixes, but 30% missingness is too much to drop or zero-fill without biasing the analysis, so the treatment must be deliberate, documented and disclosed. Option 1 silently discards about a third of the customers. Option 2 invents income values that distort averages and recodes ages on a guess. Option 3 compounds the problem, because mean imputation shrinks variance and the sigma limits are themselves distorted by the extreme values they are meant to catch, while a missing indicator preserves the signal that absence may carry.",
        difficulty: "INTERMEDIATE",
      },
      {
        text: "Shift supervisors will glance at an operations dashboard several times an hour to catch anomalies. Which design choice best supports that usage pattern?",
        options: [
          "One dense screen with more than 30 charts so that no metric can hide, refreshed hourly",
          "Five to seven KPI tiles with targets and alert states, the most critical metric top-left, one consistent color language, and a refresh cadence that keeps data current for hourly checks",
          "A rainbow palette assigning a distinct color to every series, since varied colors speed visual scanning",
          "A large table of raw events with filters, letting supervisors build their own views when something looks wrong",
        ],
        correct: 1,
        explanation:
          "Monitoring dashboards must deliver a status within seconds, so the effective design uses few high-value KPIs, explicit targets, alerting on breaches and a refresh rate matched to the decision frequency, with the top metric placed where the eye lands first. Option 0 creates cognitive overload, and an hourly refresh can hide an anomaly that appears minutes after loading. Option 2 breaks color consistency, which slows scanning and fails for colorblind users. Option 3 pushes exploratory work onto users whose job at that moment is monitoring, not analysis.",
        difficulty: "ADVANCED",
      },
      {
        text: "A monthly report must show total revenue per month and each of five product lines' contribution to that total in a single chart. Which chart communicates both clearly?",
        options: [
          "A grouped bar chart with one bar per product line for each month, drawn side by side",
          "A line chart with one line per product line plotting each line's absolute monthly revenue",
          "A stacked column chart by month, where the full column height is the monthly total and each segment is that product line's contribution",
          "A sequence of pie charts, one per month, with five slices each and the totals in the title",
        ],
        correct: 2,
        explanation:
          "A stacked column encodes two facts at once: the column height is the month's total revenue and the segment size is each product line's share of it, so part-to-whole and total are both readable. Option 0 compares absolute values side by side but never shows the total or each line's share of it, and option 1 has the same limitation with lines. Option 3 makes totals impossible to compare across months because pie areas are judged poorly. A 100% stacked column would be the right choice only when the total itself does not matter.",
        difficulty: "INTERMEDIATE",
      },
      {
        text: "Leadership wants a KPI for 'new user activation' on a food-delivery app. Which proposed definition is strongest?",
        options: [
          "The count of app downloads in the month, reported weekly by marketing channel",
          "A single engagement score that weights session length, screen views and crash rate into one number",
          "A quarterly satisfaction survey of the most active users, averaged into one score",
          "The percentage of new signups that place a first order within 7 days of signup, reported weekly by signup cohort",
        ],
        correct: 3,
        explanation:
          "A strong KPI is specific, measurable from existing data, time-boxed and tied to delivered value, and first-order-within-7-days satisfies all four while still moving week to week. Option 0 measures acquisition, not activation, and download counts can climb while activation falls. The composite score in option 1 is hard to interpret and impossible to act on directly. Option 2 samples only power users once a quarter, so it is lagging and biased toward the happiest customers.",
        difficulty: "ADVANCED",
      },
      {
        text: "The signup funnel is visit -> signup -> activate -> purchase. For the cohort that signed up in the week a redesigned checkout launched, conversion from signup to purchase fell from 22% to 15%, while the earlier funnel steps are unchanged. What is the strongest next step?",
        options: [
          "Roll back the new checkout immediately, since a 7-point drop on a 22% baseline is severe",
          "Split the signup-to-purchase path by checkout exposure, verify how exposure was assigned, and compare drop-off at each internal checkout step to localize exactly where the 7 points are lost",
          "Wait three more weeks before investigating, since single-week cohort moves are often noise",
          "Redefine the cohort to a monthly window that mixes signups exposed and unexposed to the redesign, smoothing the estimate",
        ],
        correct: 1,
        explanation:
          "The loss is localized to the part of the funnel that changed, so the correct move is to isolate exposure, confirm the assignment was not confounded, and decompose checkout into sub-steps to find where conversions disappear before any product decision. Option 0 acts before diagnosis and may discard a fixable defect such as a broken payment method. Option 2 ignores that the drop coincides exactly with the launch and that a 32% relative decline is large for noise. Option 3 averages across different experiences, which dilutes the signal instead of measuring it.",
        difficulty: "EXPERT",
      },
      {
        text: "In a spreadsheet, VLOOKUP retrieves the price from the 8th column of a 12-column product table, keyed by SKU. Analysts periodically insert new columns between the SKU and the price. Which fix is most robust?",
        options: [
          "Keep VLOOKUP with column index 8 and manually re-verify every lookup after each sheet edit",
          "Sort the product table by SKU ascending and switch VLOOKUP to approximate match mode",
          "Use INDEX(return_range, MATCH(sku, sku_range, 0)) so the return range is a reference that adjusts itself when columns are inserted, unlike a hardcoded index",
          "Move the price column to sit immediately right of the SKU column and hardcode column index 2, since inserts elsewhere can no longer break the lookup",
        ],
        correct: 2,
        explanation:
          "MATCH with match_type 0 finds the SKU's row exactly regardless of sort order, and INDEX reads from a range reference that spreadsheet engines automatically shift when columns are inserted, so the lookup keeps pointing at the price data. Option 0 leaves a silent wrong-column risk, since an insert shifts the data while the literal index 8 stays fixed. Option 1 is worse: approximate matching on unsorted or shifted data returns the nearest lower match, which can look valid while being wrong. Option 3 still breaks the moment anyone inserts a column between SKU and price and bakes the fragility into the layout.",
        difficulty: "EXPERT",
      },
    ],
  },
  {
    slug: "csda-ml-predictive",
    title: "Machine Learning & Predictive Analytics",
    description: "Regression, classification, validation strategies and deployment considerations.",
    questions: [
      {
        text: "A delivery platform refunds customers proportionally to how many minutes an order is late, and product wants a model to pre-approve refund amounts. Which task framing is most appropriate?",
        options: [
          "Binary classification of orders into late versus on-time, paying a fixed refund to the late class",
          "Regression predicting minutes late per order, with refund tiers derived downstream from the prediction",
          "Multi-class classification that buckets delay into 5-minute bins and assigns a refund to each bin",
          "Clustering of historical orders, with each cluster paying the average refund observed in that cluster",
        ],
        correct: 1,
        explanation:
          "The refund scales with delay magnitude, so the model must output a continuous quantity; a regression preserves that granularity and any tiering can be applied afterwards in the business rules. Option 0 collapses every delay into one class, so a 5-minute and a 90-minute delay receive the same treatment. Option 2 imposes arbitrary bin edges where orders one minute apart can land in different bins, and option 3 is unsupervised and ignores the observed outcome. A regression output can always be thresholded later, but a classifier cannot recover magnitude it never modeled.",
        difficulty: "INTERMEDIATE",
      },
      {
        text: "You one-hot encode a city column with 4,000 levels for a logistic model. Training covers two years of data, but production requests keep arriving with cities that never appeared in training. What is the core problem and the standard fix?",
        options: [
          "One-hot encoding leaks the label because popular cities correlate with the target, so the city column must be dropped",
          "Logistic regression automatically maps unseen cities to the global average prediction, so no action is needed",
          "The serving pipeline must emit exactly the training schema and unseen levels have no learned coefficient, so rare cities should be bucketed into an 'OTHER' level at training time and unseen cities mapped to that bucket at serving time",
          "Switch to integer label encoding so every new city receives its own integer and the model can generalize to it",
        ],
        correct: 2,
        explanation:
          "A fitted linear model has one coefficient per training column, so a city without a column has no weight, and most encoders raise an error or misalign features unless this is handled explicitly; bucketing rare cities into an 'OTHER' level during training and routing unseen cities there at serving keeps the schema stable. Option 0 confuses correlation with leakage, since one-hot encoding itself uses no label information. Option 1 describes no real behavior of logistic regression, and option 3 imposes a spurious ordinal ordering that linear models misinterpret. In scikit-learn, OneHotEncoder with handle_unknown='ignore' encodes unseen categories as all zeros, which behaves like the reference level.",
        difficulty: "ADVANCED",
      },
      {
        text: "You must choose among five candidate models using 4,000 labeled rows. Why is 5-fold cross-validation preferred over a single 80/20 train-validation split for this comparison?",
        options: [
          "Every row serves as validation exactly once and as training in the other four folds, so the comparison averages out the luck of one particular split and uses more of the data in both roles",
          "Training the model five times makes the finally selected model five times more accurate than a single fit",
          "A strong cross-validated score removes the need to hold out a final test set before shipping the model",
          "Cross-validated folds are guaranteed to be identically distributed, which eliminates class imbalance in the data",
        ],
        correct: 0,
        explanation:
          "On 4,000 rows, one split can favor a model by accident, and averaging five complementary splits reduces the variance of the performance estimate while giving every observation a turn at validation. Option 1 confuses performance estimation with model quality: the folds score models, they do not strengthen the final fit, which is retrained on the chosen configuration. Option 2 is false because model selection still needs an untouched test set for an unbiased estimate of future performance. Option 3 overstates the guarantee, since stratification can balance fold label proportions but cannot remove imbalance present in the data.",
        difficulty: "ADVANCED",
      },
      {
        text: "A fraud dataset contains 0.5% fraudulent transactions. A baseline logistic model reaches 99.5% validation accuracy and the team declares victory. What is the most appropriate response?",
        options: [
          "Oversample the minority class to a 50/50 mix before splitting into train and validation, then report the new accuracy",
          "Accept the result, because 99.5% accuracy on a large validation set is statistically significant",
          "Collect more legitimate transactions so that majority-class statistics are better estimated",
          "Report precision, recall or PR-AUC instead of accuracy, apply class weights or resampling inside the training pipeline only, and set the threshold from the relative cost of a missed fraud versus a false alert",
        ],
        correct: 3,
        explanation:
          "A model that predicts 'not fraud' for every row already scores 99.5% at this base rate, so accuracy cannot distinguish learning from triviality; PR-AUC and recall expose what accuracy hides. Option 0 resamples before the split, which leaks duplicated minority rows into validation and inflates the metric. Option 1 mistakes a meaningless number for significance. Option 2 pushes the class balance even further from reality and does nothing for detection. Class weighting inside a proper pipeline changes training without corrupting the validation distribution.",
        difficulty: "ADVANCED",
      },
      {
        text: "A churn pipeline scores 0.93 validation AUC but only 0.71 in production. The pipeline standardizes numeric columns with mean and std computed over the whole dataset before the train/test split, and it uses the feature total_charges_30d_after, snapshotted 30 days after the 30-day churn-label window closes. Which explanation fits best?",
        options: [
          "Both steps leak: the delayed feature is measured after the outcome is known and largely encodes it, and computing scaling statistics on all rows lets test data influence preprocessing, inflating validation scores",
          "Only the delayed feature leaks, while computing scaling statistics over all rows is standard practice and never affects validation scores",
          "Only the scaling leaks, and the delayed feature is legitimate because a column with the same name exists in production",
          "Neither step leaks, and the AUC gap is explained entirely by users changing behavior after deployment",
        ],
        correct: 0,
        explanation:
          "A feature snapshotted after the labeling window closes is post-outcome information, which is the classic cause of excellent validation and poor live performance, and preprocessing statistics such as scalers must be fit on training data only, so option 1 is wrong to call whole-dataset scaling harmless even though its bias is usually the smaller of the two. Option 2 fails because a same-named production column cannot contain post-window values at scoring time, so it is not the same quantity. Option 3 ignores two textbook leakage mechanisms. The fix is to fit preprocessing within training folds and use feature values frozen at or before prediction time.",
        difficulty: "EXPERT",
      },
      {
        text: "A logistic regression for loan default uses standardized features. The fitted coefficient on credit_utilization is 0.69. How should you interpret this coefficient?",
        options: [
          "A one-standard-deviation increase in utilization raises the default probability by 69 percentage points",
          "A one-standard-deviation increase in utilization multiplies the odds of default by about 2, holding the other features fixed",
          "A one-standard-deviation increase in utilization doubles the probability of default, holding the other features fixed",
          "The model is 69% confident that a customer with above-average utilization will default",
        ],
        correct: 1,
        explanation:
          "The linear predictor in logistic regression models the log-odds, so exp(0.69) is about 2.0, meaning a one-standard-deviation increase roughly doubles the odds of default with other features held fixed. Option 0 converts the coefficient directly into a probability change, but the actual probability shift depends on the starting probability and is always smaller than the odds ratio. Option 2 substitutes probability for odds, which only coincide at very low baselines. Option 3 confuses a slope on the log-odds scale with a confidence statement.",
        difficulty: "ADVANCED",
      },
      {
        text: "A single fully grown decision tree badly overfits its training set, yet a random forest of fully grown trees on the same data generalizes well. What explains the improvement?",
        options: [
          "Each forest tree is pruned to a shallow depth, so the ensemble averages several high-bias, low-variance models",
          "Random feature subsampling at each split filters out noisy predictors before training, so every tree is built from only the informative features",
          "Fully grown trees have low bias but high variance, and averaging many trees grown on bootstrap samples with random feature subsets decorrelates their errors, so the ensemble's variance falls well below a single tree's",
          "Bootstrap sampling guarantees that one of the trees equals the true data-generating process, and the forest's majority vote selects it",
        ],
        correct: 2,
        explanation:
          "Averaging low-bias estimators whose errors are not perfectly correlated shrinks the ensemble's variance far below that of any single member, and bootstrap samples plus random feature subsets at each split are exactly what decorrelates the trees so the averaging is effective. Option 0 is wrong because random forest trees are typically grown fully deep, keeping bias low rather than pruned shallow. Option 1 misreads feature subsampling, which applies randomly at each split and is not feature selection that removes noise. Option 3 is false because no individual tree equals the true process and the forest averages predictions rather than picking one.",
        difficulty: "ADVANCED",
      },
      {
        text: "A daily store-sales model with lagged sales and rolling-mean features was evaluated with a random 80/20 train/test split and showed strong RMSE, but next-week forecasts are poor. What is the most likely cause and the correct evaluation scheme?",
        options: [
          "Duplicate rows leaked between train and test, so deduplicate and rerun the random split",
          "The learning rate is too high, so lower it and the random split will become reliable",
          "The features need stratified sampling so that train and test share the same distribution of daily sales",
          "A random split trains on days after the validation days and lets lag or rolling features share information across the boundary, so future data leaks; evaluate with forward-chaining folds that train strictly on the past and validate on the following window",
        ],
        correct: 3,
        explanation:
          "Shuffling time-ordered data lets the model learn from periods that lie in the future of the rows it must predict, and lag or rolling features computed before the split carry validation-period values into training rows, so the random-split RMSE is optimistic and unrepresentative of true forecasting. Forward-chaining, also called walk-forward, validation trains on all data up to time t and scores only on later windows, matching how the model is deployed. Options 0, 1 and 2 each patch a symptom, since deduplication, tuning and stratification do nothing about the violated temporal ordering.",
        difficulty: "EXPERT",
      },
      {
        text: "A model's training pipeline imputes missing income with the median computed on the training data. The online serving path instead computes the median over a rolling 7-day window of live traffic. The same raw request now produces different predictions offline and online, and accuracy drifts month over month. What is happening?",
        options: [
          "Train-serving skew from divergent preprocessing: the live median differs from the frozen training median, so the served model effectively sees a different feature distribution; fix it by shipping the same preprocessing artifact, and monitor distribution drift separately",
          "Pure concept drift: customers changed, so retraining on recent data will make the two paths agree",
          "Label leakage: the rolling median encodes the outcome and inflates offline validation scores",
          "Overfitting in the imputation step: adding regularization will bring online and offline predictions back together",
        ],
        correct: 0,
        explanation:
          "Train-serving skew is a mismatch between how features are computed at training and at serving, and here the frozen training median and the rolling live median yield different imputed values for identical raw inputs, so the two predictions diverge by construction. The fix is to compute the statistic once during training and ship it inside the model artifact, or log raw and transformed features and replay them for parity tests. Option 1 misdiagnoses, because retraining cannot reconcile two different preprocessing definitions, and options 2 and 3 name unrelated mechanisms, since the median uses no labels and regularization does not change how features are computed. Any month-over-month decay on top of this may be genuine drift, but that is a separate phenomenon to monitor.",
        difficulty: "EXPERT",
      },
      {
        text: "A card-fraud model flags transactions for human review. A missed fraud costs the bank the full transaction amount, while a false alert costs a two-minute manual check. When setting the operating threshold on a fixed model, which metric should the team prioritize?",
        options: [
          "Precision, to minimize the number of transactions the review team must handle",
          "Recall, because misses are the expensive error class, while monitoring precision to keep the alert queue staffable",
          "Accuracy, since it balances both error types into a single number",
          "Specificity, because correctly clearing legitimate transactions indicates a healthy model",
        ],
        correct: 1,
        explanation:
          "The error costs are asymmetric: a miss loses money directly while a false positive costs minutes of review, so the threshold should favor recall, with precision watched so the review workload stays feasible. Option 0 optimizes reviewer convenience over loss prevention. Options 2 and 3 let the enormous legitimate class dominate the metric, which hides fraud misses in exactly the way accuracy does at a 0.5% base rate. If the system auto-blocked cards with no human in the loop, the false-positive cost would rise sharply and precision would deserve much more weight.",
        difficulty: "INTERMEDIATE",
      },
    ],
  },
  {
    slug: "csda-projects-interviews",
    title: "Projects & Technical Interviews",
    description: "Case-based data projects, stakeholder communication and interview scenarios.",
    questions: [
      {
        text: "In an interview you are asked: 'Churn is rising. How would you structure your analysis?' Which answer is strongest?",
        options: [
          "Pull every customer table available, compute churn rate by month, and share a spreadsheet of 60 metrics per cohort",
          "Agree on a churn definition and window, work backwards from the retention action the business could take, segment churners against retained customers on behavior, quantify the strongest drivers, and close with one testable recommendation",
          "Train a neural network on all customer fields immediately and rank churn drivers by feature importance",
          "Survey all past customers asking why they left, then report the five most cited reasons",
        ],
        correct: 1,
        explanation:
          "Strong analyses are decision-first: the definition fixes the measurement, segmentation finds where churn concentrates, and the deliverable is a lever the business can pull rather than a description of the past. Option 0 produces volume with no hypothesis or recommendation attached. Option 2 inverts the process, since modeling before defining the target invites leakage and feature importance that stakeholders cannot act on. Option 3 yields recall-biased, non-response-biased reasons that say nothing about who churns, when, or how much revenue is involved.",
        difficulty: "ADVANCED",
      },
      {
        text: "Yesterday's daily active users fell 18% versus the trailing 30-day average. The on-call analyst asks you where to start. What is the soundest first move?",
        options: [
          "Post in the leadership channel that the latest release caused the drop so the team can begin a rollback",
          "Switch the dashboard to a 7-day rolling average so the anomaly stops alarming stakeholders",
          "Rule out measurement causes first: check pipeline freshness and backfills, tracking or SDK release notes, partial-day and timezone effects, and whether the drop concentrates in one platform, version or geography",
          "Launch an A/B test on the most recently shipped feature to establish causality for the drop",
        ],
        correct: 2,
        explanation:
          "An 18% one-day move is as likely to be instrumentation or data plumbing as behavior, so the standard sequence is to confirm the number is real before diagnosing causes, and segmentation then tells you where to look next. Option 0 assigns causation without evidence and can trigger an unnecessary rollback. Option 1 hides the signal instead of explaining it, which is the opposite of what monitoring is for. Option 3 misuses the tool, since experiments choose between options going forward rather than attribute an observed regression, and they take days.",
        difficulty: "ADVANCED",
      },
      {
        text: "A CRM exports an orders CSV every night at 02:00. Leadership wants a trustworthy retention dashboard visible by 09:00. Which design is most defensible?",
        options: [
          "A cron job that loads the CSV and overwrites the dashboard's source table nightly, assuming the upstream export is reliable",
          "A manual import done each morning by whichever analyst arrives first, with corrections circulated by email",
          "A streaming ingestion platform, because streaming is the industry standard and cadence can be increased later",
          "A scheduled job with validation gates such as row-count deltas, schema checks and duplicate detection, idempotent loading into a versioned warehouse table, a stable serving table for the dashboard, and freshness or failure alerts with a documented recovery path",
        ],
        correct: 3,
        explanation:
          "Trustworthiness comes from validation and alerting rather than transport technology: gates catch partial or malformed exports before they reach the dashboard, idempotent loading makes reruns safe, and alerts plus a runbook make the 09:00 deadline survivable. Option 0 fails silently the first time the export is late, truncated or schema-shifted. Option 1 has no reproducibility and no owner of the numbers. Option 2 massively over-engineers a nightly batch and adds operational burden while gaining nothing in reliability at this cadence.",
        difficulty: "EXPERT",
      },
      {
        text: "Marketing asks whether the new landing page 'works' and wants your recommendation on what to measure. Which metric set is the strongest answer?",
        options: [
          "Sign-up conversion rate from the page, plus 7-day activation of those signups, judged against a baseline or a control group",
          "Total page views of the landing page, since traffic is the direct output of the page",
          "Average time on page, since longer engagement signals that the content resonates",
          "Bounce rate alone, because one simple number keeps the weekly report easy to read",
        ],
        correct: 0,
        explanation:
          "The page works only if it moves a downstream outcome, so conversion to sign-up and the quality of those signups, measured against a baseline or control, tie the metric to the actual business question. Option 1 measures reach, and page views can rise while conversions fall. Option 2 is confounded in both directions, since confusing pages also increase dwell time. Option 3 collapses the funnel into one number that cannot distinguish interested visitors from lost ones.",
        difficulty: "INTERMEDIATE",
      },
      {
        text: "A stakeholder needs weekly revenue by region by Friday. The source table has duplicate order IDs, currency values in mixed formats such as '1,200' and '1200', and 40% of rows missing region. What is the best course of action?",
        options: [
          "Drop every row with a missing region, deliver the report on the remaining 60%, and note the coverage in a footnote",
          "Profile the table, confirm with the data owner how duplicates and mixed formats arise, document deterministic cleaning rules, and bring the 40% null-region problem back with options rather than silently dropping or backfilling it",
          "Assign every null region the most common region so that all revenue is attributed and regional totals still sum to the grand total",
          "Deliver the report directly from the raw table and add a footnote that the numbers may be inaccurate",
        ],
        correct: 1,
        explanation:
          "Duplicate IDs and currency formatting have objective fixes once their root cause is known, but 40% missing region is a material gap that belongs in a conversation: it may need a better source join, a mapping table or an explicit 'Unknown' category, and the stakeholder should choose with full information. Option 0 quietly biases every regional number depending on where the nulls sit. Option 2 fabricates the largest attribution in the report. Option 3 ships numbers the analyst already distrusts, and confirming root causes with the owner also stops the same cleaning debt from recurring next week.",
        difficulty: "INTERMEDIATE",
      },
      {
        text: "A new search ranking is proposed for an e-commerce app and the business wants its revenue impact. Which evaluation plan is most defensible?",
        options: [
          "Show the new ranking to all users for one week and compare revenue against the previous week",
          "Randomize page views into control and treatment, run a t-test after one day, and stop as soon as p < 0.05",
          "Randomize users into control and treatment, pre-register the primary revenue metric and minimum detectable effect, size the experiment to span whole weekly cycles, add guardrail metrics, and decide only at the planned horizon",
          "Survey a panel of frequent shoppers on which ranking they prefer and extrapolate the revenue effect from stated intent",
        ],
        correct: 2,
        explanation:
          "User-level randomization keeps each shopper on a single experience, pre-registration with a fixed horizon controls false positives, and whole business cycles absorb day-of-week seasonality while the power calculation secures enough users for the chosen effect size. Option 0 has no concurrent control, so promotions and seasonality confound the comparison. Option 1 fails twice: randomizing page views lets one user see both variants, and stopping at the first significant p-value inflates the false-positive rate through repeated testing. Option 3 measures stated preference, which predicts spend behavior poorly.",
        difficulty: "EXPERT",
      },
      {
        text: "A marketing director emails: 'Build me a dashboard for our campaigns.' What is the strongest professional response?",
        options: [
          "Build a dashboard exposing every campaign table in the warehouse behind a date filter, so the director never hits a dead end",
          "Reply with a link to the BI tool documentation and offer a training session so the request becomes self-service",
          "Clone the dashboard built for the sales team, swap the logo, and send it over as a quick win",
          "Ask which decisions the dashboard should support and how often it will be viewed, who else will see it, and which numbers the director already trusts, then agree definitions and refresh cadence and validate a one-screen mock before building",
        ],
        correct: 3,
        explanation:
          "Requirements gathering turns a vague artifact request into a decision-support tool: viewing frequency drives the refresh cadence, the audience drives the level of detail, and trusted numbers anchor the definitions, so a cheap mock can be corrected before engineering effort is spent. Option 0 delivers cognitive overload with no guidance toward action. Option 1 abdicates the consulting role the request actually implies, and option 2 imports another domain's metrics, which will answer the wrong questions. A mock-up also surfaces definitional disputes, such as what even counts as a campaign, while they are still cheap to fix.",
        difficulty: "ADVANCED",
      },
      {
        text: "Your analysis found that weekend orders in tier-2 cities convert 30% lower because of stockouts, and fixing it is worth an estimated 2 million in quarterly revenue. You get two minutes with the CEO. How should you open?",
        options: [
          "State the finding, the recommendation and its quantified value first, then give at most three supporting numbers and offer the method as follow-up",
          "Walk through the SQL joins, cleaning steps and data sources first so the CEO can validate the finding before hearing it",
          "Open with the history of the project and how the team came to investigate weekend orders",
          "Present the twelve-chart appendix and let the CEO discover the stockout pattern personally, so the conclusion feels earned",
        ],
        correct: 0,
        explanation:
          "Executives need the conclusion, the stakes and the ask in the first sentence; the method matters for trust but should be offered rather than narrated, which is the pattern of leading with the insight. Option 1 buries the decision in implementation detail the audience did not ask for. Option 2 spends the scarce two minutes on process instead of value. Option 3 hands the analysis work back to the audience and will not survive the time slot, and preparing one anticipated objection, such as whether stockouts really cause the gap, beats packing in more charts.",
        difficulty: "ADVANCED",
      },
      {
        text: "Your analysis backlog: (a) a pricing elasticity deep-dive, high impact, three weeks; (b) a two-hour fix for a duplicate-order bug that unblocks the weekly exec report; (c) sentiment analysis of support tickets, impact unclear; (d) rebuilding a legacy chart nobody opens. How should you sequence the work?",
        options: [
          "Work strictly in the order the requests arrived, so stakeholders see the queue is fair and keep trusting it",
          "Rank by expected decision value over effort: ship (b) now to unblock weekly reporting, scope (a) as the major bet, time-box (c) to a cheap probe before committing, and decline or defer (d) with a stated reason",
          "Start with (c) because an ML showcase demonstrates the team's technical range in the next review",
          "Begin with (a), since the highest-impact item should always go first regardless of how long it takes",
        ],
        correct: 1,
        explanation:
          "Value-over-effort sequencing captures the quick unblocking win immediately, reserves capacity for the highest-value bet, and treats uncertain value as something to buy information about cheaply rather than assume. Option 0 optimizes for perceived fairness instead of outcomes. Option 2 spends scarce analyst capacity on impression management, and option 3 ignores that a three-week effort should not jump ahead of a two-hour blocker that stakeholders are actively waiting on. Declining or deferring (d) explicitly, with a reason, is what keeps the backlog honest.",
        difficulty: "ADVANCED",
      },
      {
        text: "Your query shows refunds in one region tripling in a single week. Before escalating to leadership, what is the strongest validation sequence?",
        options: [
          "Escalate immediately, because a threefold week-over-week change is always material and any delay costs money",
          "Replace the week's value with the region's previous monthly average, mark it as an outlier, and escalate the adjusted trend instead",
          "Recompute the number through an independent path such as a different query or a pre-aggregated finance table, check for join fan-out that double counts refunds and for unit or currency confusion, and confirm the pattern on a sample of raw rows before escalating",
          "Re-plot the same query output as a different chart type and check whether the spike survives the change",
        ],
        correct: 2,
        explanation:
          "Reproducing a surprising number through an independent route and drilling into raw rows separates a real change from a join bug or unit error, and join fan-out is a classic cause of exactly this kind of sudden multiplication. Option 0 risks leadership trust on what may be a pipeline artifact. Option 1 fabricates a number and would hide a genuine problem, and option 3 re-renders the same data, so any query error persists unchanged in the new chart. The eventual escalation should carry the finding, the validation performed and the remaining caveats.",
        difficulty: "EXPERT",
      },
    ],
  },
]
