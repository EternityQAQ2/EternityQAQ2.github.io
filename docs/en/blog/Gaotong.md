---
title: Dalian University of Technology Advanced Statistical Methods Course Summary
tags:
  - DUT
  - Advanced Statistical Methods
createTime: 2024/05/11 22:38:53
permalink: /en/blog/ketyaal8/
---

# Advanced Statistics
#### 5/11/2024 Linxi(LiLinxi) 2024 Gaotong
#### Reference:2020YangChengYu
RSS (residual sum of squares), RSE (residual standard error), and MSE (mean squared error)
$$
RSS = \sum_{i=1}^n (Y_i - \hat{Y}_i)^2
$$
$$
MSE = \frac{RSS}{n - p}
$$
$$
RSE = \sqrt{MSE} = \sqrt{\frac{RSS}{n - p}}
$$


##  Chapter 2 Statistical Learning
###  What Is Statistical Learning

**Input variables** are usually denoted by **X**, also called **predictors**, **independent variables**, or **feature variables**

**Output variables** are usually denoted by **Y**, also called **response variables** or **dependent variables**
$$
Y = f(X) + ε
$$
f is a function of X, fixed but unknown. f represents the systematic information that X provides about Y, and ε is the **random error term** (independent of X, with mean 0)

####   When Do We Need to Estimate f

**Prediction** and **inference**.

##### Prediction

Prediction mainly concerns the accuracy of the estimate of f, without concern for how it makes predictions (treating f as a black box)

Accuracy involves **reducible error** and **irreducible error**. Reducible error can be reduced by choosing a more suitable statistical learning method

##### Inference

Inference mainly concerns how changes in $X_1$,$X_2$,... affect Y (f cannot be treated as a black box)

#### How to Estimate f

Most estimation tasks can be divided into **parametric methods** and **nonparametric methods**
The key characteristic of nonparametric methods is that they do not assume a specific probability distribution or data model form. In other words, nonparametric methods do not prespecify the mathematical form of the data-generating process, but reveal relationships between variables through the data themselves.
![](/assets/Gaotong/Y1.png)
Natural splines do not assume that the data follow a particular functional form (such as linear or polynomial), but flexibly fit the data using piecewise polynomials and knots. This is a nonparametric characteristic.
Regression trees do not require any specific model form to be prespecified, but partition the input space in a data-driven way.
##### Common Characteristics of Nonparametric Methods
Flexible models: no specific functional form needs to be prespecified; model complexity relates to the amount of data.
Data-driven: the model structure depends directly on the data, and more data can improve model performance.
Broad applicability: able to handle a wider range of data distributions and nonlinear relationships.
##### Parametric Methods

Assume that the function f has a certain form, and use the training dataset to fit the model (estimate its parameters), thereby simplifying the problem of estimating f to estimating a set of parameters

> Overfitting: fitting errors or noise

##### Nonparametric Methods

Make no explicit assumption about the form of f, aiming to get as close as possible to the data points

(Thin-plate splines)

#### Trade-off Between Prediction Accuracy and Model Interpretability

Generally, as the smoothness of a method increases, its interpretability decreases

####  Supervised and Unsupervised Learning

Supervised learning: the dataset has corresponding response variables to guide data analysis

> Logistic regression, support vector machines

Unsupervised learning: the dataset lacks a response variable to guide data analysis

> Clustering

Semi-supervised learning: some observations have responses and some do not

####  Regression and Classification Problems

Variables are often divided into **quantitative** and **qualitative** types. A quantitative response variable gives a regression problem; a qualitative response variable gives a classification problem



###   Assessing Model Accuracy

#### Assessing Goodness of Fit

A common evaluation criterion is **mean squared error** (mean squared error, **MSE**)
$$
MSE = \frac{1}{n}\sum_{i=1}^{n}(y_i-\hat{f}(x_i))^2
$$
$$
MSE = \frac{1}{n}*RSS
$$
Our goal is to minimize the model's test mean squared error

As model smoothness increases, training mean squared error decreases, but test mean squared error does not necessarily decrease

> A model with a small training mean squared error but a large test mean squared error is said to overfit
>
> Reducing model smoothness can reduce test mean squared error

##### Degrees of Freedom

Degrees of freedom is the formal term for **describing how smooth a curve is**

#### Bias-Variance Trade-off

$$
E(y_0-\hat{f}(x_0))^2=Var(\hat{f}(x_0))+[Bias(\hat{f}(x_0))]^2+Var(ε)
$$

> Expected test mean squared error can be decomposed into the variance of the prediction $\hat{f}(x_0)$, the squared bias of the prediction $\hat{f}(x_0)$, and the variance of the error term ε

We therefore need a model that minimizes bias and variance in combination

##### Bias

Bias (bias) refers to the error introduced by choosing a simple model to approximate the true function

##### Variance

Variance (variance) describes how much the estimated function changes when f is estimated using a different training dataset

![](/assets/Gaotong/2_1.png)
![](/assets/Gaotong/图片1.jpg)

For a statistical learning model to have good test performance, it must have both low variance and low bias
**Generally, using a smoother method increases the resulting model's variance and decreases its bias.**

####  Classification Models
The training error rate is given by the following formula
$$
\frac{1}{n}\sum_{i=1}^{n}I(yi\neq \hat yi)
$$
The test error rate is given by the following formula,
$$
Ave(I(y0 \neq \hat y0))
$$

Bayes classifier
KNN
The choice of k has a fundamental effect on obtaining a KNN classifier. When K= 1, the decision boundary is very irregular, and the model fitted from the data cannot match the Bayes decision boundary exactly. This classifier has low bias but very high variance. As K increases, model smoothness decreases, yielding a nearly linear decision boundary.
![](/assets/Gaotong/Y3.png)

---

##  Chapter 3 Linear Models


Linear regression is a statistical method for studying linear relationships between two or more variables. Depending on the number of variables, it can be divided into simple linear regression and multiple linear regression.


###  Simple Linear Regression

####  Definition
Simple linear regression studies the linear relationship between two variables, one an **independent variable** (`X`) and the other a **dependent variable** (`Y`). Its mathematical model is:
$$
Y = \beta_0 + \beta_1X + \epsilon
$$
- $\beta_0$: the intercept, representing the predicted value of `Y` when `X=0`.
- $\beta_1$: the slope, representing the average change in `Y` for each one-unit increase in `X`.
- $\epsilon$: random error.

####  Objective
Estimate the parameters $\beta_0$ and $\beta_1$ by minimizing the **residual sum of squares (RSS)**:
$$
RSS = \sum_{i=1}^n (Y_i - (\beta_0 + \beta_1X_i))^2
$$
####  Standard Errors and Confidence Intervals
In a linear regression model, the confidence interval for the regression coefficient $\beta_1$ estimates the possible range of its true value, based on its estimate $\hat{\beta}_1$ and standard error $SE(\hat{\beta}_1)$.
The formula for the standard error of $\beta_1$ is:
$$
SE(\hat{\beta}_1) = \sqrt{\frac{\hat{\sigma}^2}{\sum_{i=1}^n (X_i - \bar{X})^2}}
$$
For a linear regression model, the confidence interval for $\beta_1$ is:
$$
\hat \beta_1 \pm 2 *SE(\hat \beta_1)
$$
#### Assumptions
1. A linear relationship exists between the independent and dependent variables.
2. The expected residual is zero, i.e., $E(\epsilon) = 0$.
3. Residual variance is constant (homoscedasticity).
4. Residuals are independent.
5. Residuals follow a normal distribution (usually for inference).

---

###  Multiple Linear Regression

####  Definition
Multiple linear regression extends simple linear regression to study the linear relationship between multiple independent variables (`X1, X2, ..., Xp`) and the dependent variable `Y`. Its mathematical model is:
$$
Y = \beta_0 + \beta_1X_1 + \beta_2X_2 + \cdots + \beta_pX_p + \epsilon
$$

- $\beta_0$: the intercept, representing the predicted value of `Y` when all independent variables are 0.
- $\beta_1, \beta_2, \dots, \beta_p$: regression coefficients for the independent variables, representing each variable's effect on the dependent variable (assuming the other variables remain constant).

#### Objective
Estimate the parameters by minimizing the residual sum of squares:
$$
RSS = \sum_{i=1}^n \left( Y_i - \left( \beta_0 + \sum_{j=1}^p \beta_jX_{ij} \right) \right)^2
$$

####  Assumptions
The same as for simple linear regression, but applied to multiple variables:
1. Relationships between the independent variables and the dependent variable are linear.
2. There is no high collinearity among the independent variables.
3. Residuals have mean zero and constant variance, are independent, and follow a normal distribution.

### Evaluating Model Parameters
![](/assets/Gaotong/Y4.png)
$$
RSE = \sqrt{\hat{\sigma}^2} = \sqrt{\frac{1}{n - p - 1} \sum_{i=1}^n (Y_i - \hat{Y}_i)^2}
$$
$$
R^2 = 1 - \frac{\sum_{i=1}^n (Y_i - \hat{Y}_i)^2}{\sum_{i=1}^n (Y_i - \bar{Y})^2} = 1-\frac{RSS}{TSS}
$$
$$
F = \frac{\frac{\text{Explained Variance}}{p}}{\frac{\text{Unexplained Variance}}{n - p - 1}} = \frac{\frac{TSS - RSS}{p}}{\frac{RSS}{n - p - 1}}
$$
The smaller the RSE, the larger $R^2$, and the smaller F, the better the results.

###  Other Issues in Regression Models
####  Nonlinearity in the Data
A residual plot ( residual plot) is a useful graphical tool for identifying nonlinearity. Given a simple linear regression model, we can draw a scatterplot of the residuals $ ei = Yi - Yi $ against the predictor X i. In multiple regression, because there are several predictors, we instead plot residuals against predicted values (or fitted values ( fitted)) Yi. **Ideally, a residual plot shows no clear pattern. A clear pattern indicates that some aspect of the linear model may be problematic.**

![](/assets/Gaotong/Y5.png)
####   Correlation of Error Terms
An important assumption of the linear regression model is that the error terms 𝜀_1,𝜀_2,… 𝜀_𝑛 are uncorrelated. If the error terms are correlated, estimated standard errors tend to underestimate the true standard errors, so confidence and prediction intervals are narrower than the true intervals. For example, the actual probability that a 95% confidence interval contains the true parameter will be well below 0.95. This can lead to incorrect conclusions.
####   Nonconstant Variance of Error Terms
Another important assumption of the linear regression model is that the error terms have constant variance $ VAR(𝜀_𝑖)=𝜎^2$. Hypothesis testing and the calculation of standard errors and confidence intervals rely on this assumption.
Usually, however, the error variance is not constant. For example, it may increase as the response increases. A funnel-shaped residual plot indicates nonconstant error variance, or heteroscedasticity.
In the lower-left plot, residuals increase with fitted values.
![](/assets/Gaotong/Y6.png)

####  Outliers
An outlier (outlier) is a point whose Yi is far from the model's predicted value.

![](/assets/Gaotong/Y7.png)


####  High-Leverage Points
High leverage (high leverage) means that the observation Xi is unusual.
####   Residuals vs Leverage Plot in R
Horizontal axis (Leverage): shows leverage values, measuring each sample's influence on model fitting. High-leverage points lie near the right side of the plot.
Vertical axis (Residuals): shows standardized residuals, measuring the difference between actual and predicted values.
Cook’s Distance: shown as dashed lines, used to assess a point's overall influence on the model.

##### Outliers:
Usually appear at the **top or bottom** of the plot, with residuals noticeably larger than those of other points (above or below the range of 2 or 3).
Although these points may have little influence on the model, they indicate large errors in the model's predictions for these points.
##### High-Leverage Points:
Located toward the right of the horizontal axis, with high leverage values. These points have large Cook’s Distance and may substantially affect model parameters.

![](/assets/Gaotong/Y8.png)

117 is a high-leverage point; points with vertical coordinates greater than 2 are outliers.

#### Collinearity
Collinearity means that two or more predictors are highly correlated. As in the Credit dataset below (right plot), it makes it difficult to separate the effects of individual variables on the response.

![](/assets/Gaotong/图片3.png)

A simple way to detect collinearity is to examine the predictors' correlation matrix. However, even if no pair of variables is particularly highly correlated, three or more variables may exhibit collinearity, called multicollinearity.
A better approach is to calculate the variance inflation factor (VIF): the ratio of the variance of the coefficient (𝛽_𝑗 ) ̂ when fitting the full model to its variance in a single-variable regression. The smallest possible VIF is 1, indicating no collinearity at all. Typically, a VIF above 5 or 10 indicates a collinearity problem.
####  Comparing Linear Regression and K-Nearest Neighbors: The Curse of Dimensionality.
Deteriorating prediction performance as dimensionality increases is a common problem for KNN, because the sample size decreases greatly in high dimensions. The figure below has 100 training observations. When p=1, these points provide enough information to estimate f(X) accurately. However, spreading these 100 observations across p=20 dimensions leaves no neighbors near a given observation—that is, when there are only a few observations per predictor, parametric methods often outperform nonparametric methods.
![](/assets/Gaotong/图片4.png)


##  Chapter 4 Classification

### Logistic Regression
#### Overview
Logistic regression is a widely used linear classification model for predicting outcomes in binary or multiclass problems. Its core idea is to map linear regression predictions into the interval [0, 1] using the **logistic function (logistic function)**, thereby obtaining class probabilities.
#### Mathematical Expression
$$
\log\left(\frac{P}{1-P}\right) = z
$$
Where:
- \( P \) is the probability that the event occurs.
- \( 1-P \) is the probability that the event does not occur.
- \( z = w^T x + b \) represents the output of the linear model.
### Linear Discriminant Analysis
####  Overview
Linear discriminant analysis is a classical dimensionality reduction and classification method, often used to project high-dimensional data into a low-dimensional space while preserving class separability. LDA's core idea is to find the optimal separation direction by maximizing the ratio of between-class scatter to within-class scatter.
#### Core Idea
LDA aims to find a linear transformation matrix \( W \) that maximizes distances between classes and minimizes distances within classes in the projected data.
LDA aims to project high-dimensional features into a low-dimensional subspace while maintaining good between-class separability and maximizing within-class variance.
![](/assets/Gaotong/图片5.png)

#### ROC Curve
![](/assets/Gaotong/图片6.png)
![](/assets/Gaotong/图片7.png)

### Quadratic Discriminant Analysis
Assuming a multivariate Gaussian distribution but allowing each class of observations its own covariance matrix gives quadratic discriminant analysis (quadratic discriminant analysis, QDA)
![](/assets/Gaotong/图片8.png)
Bayes (purple dashed line), LDA (black dotted line), QDA (green solid line)

### Comparing Methods
Parameters in logistic regression are estimated by maximum likelihood
LDA is calculated using estimated normal distribution means and variances
The results of the two should therefore be close. However, LDA assumes that observations follow Gaussian distributions with the same covariance in every class; when this assumption holds, LDA can give better results

> Split a dataset into training and test sets of equal size and try two different classification procedures. First apply logistic regression, obtaining an error rate of 20% on the training set and 30% on the test set. Next apply 1-nearest neighbors (K=1), obtaining an average error rate (averaged over the training and test sets) of 18%. Based on these results, which classification method is preferable for new observations? Why?
> 	After training KNN with K=1 on the training set, calculating accuracy on the training dataset gives 100%, because the model has already seen these values and formed a rough decision boundary for K=1. This means that KNN with K=1 in this problem has a training error rate of 0% and a test error rate of 36%. Logistic regression has a test error rate of 30%, somewhat lower than 36%, so choose logistic regression for classification.

## Chapter 5 Resampling Methods



Purpose of introduction: to estimate test error

Basic approach: randomly divide the available samples into a **training set** and a **test set**

Quantitative responses should be assessed using mean squared error; qualitative responses should be assessed using the misclassification rate



### Cross-Validation

#### Validation Set Approach

Directly split the dataset randomly into training and test sets

##### Advantages

- Simple computation
- Good interpretability

##### Disadvantages

- The validation estimate of the test error rate varies greatly, depending on which observations are included in the training/validation sets
- Only a subset is used to fit the model, so validation set error may overestimate the test error of a model fitted on the entire dataset

#### Leave-One-Out Cross-Validation (LOOCV)

Select one observation as the test set and the remaining n-1 observations as the training set; train and test to obtain the mean squared error MSE for this observation

Repeat this step n times to obtain n MSEs, then calculate their average using the following formula
$$
CV_{(n)}=\frac{1}{n}\sum_{i=1}^{n}MSE_i
$$


#### K-Fold Cross-Validation

Randomly divide the observations into k groups of approximately equal size. Each time, select one group as the test set and the remaining k-1 groups as the training set; train and test to obtain the mean squared error MSE for this test set

Repeat this step k times to obtain n MSEs, then average them in the same way

##### Advantages

- Lower variance than LOOCV
- Simpler computation than LOOCV

##### Disadvantages

- Higher bias than LOOCV
- Randomness in the split, unlike LOOCV

##### Bias-Variance Trade-off in K-Fold Cross-Validation

As K decreases, bias decreases and variance increases; as K increases, variance decreases and bias increases



### Bootstrap

Use: to measure a specified estimator, such as estimating the standard errors of coefficients in a linear regression model

Randomly select n observations from the dataset (sampling with replacement) to form a bootstrap dataset $Z^{·1}$, and use this dataset to obtain a bootstrap estimate of α, giving $\hat{α}^{·1}$

Repeat B times (where B is a large number) to obtain B corresponding estimates $\hat{α}^{·1},...,\hat{α}^{·B}$, then use the formula to calculate the standard error of these bootstrap estimates
$$
SE_B(\hat{α})=\sqrt{\frac{1}{B-1}\sum_{r=1}^{B}(\hat{α}^{·r}-\frac{1}{B}\sum_{r^{'}=1}^{B}\hat{α}^{·r^{'}})^2}
$$


#### Other Uses of the Bootstrap

- Mainly used to obtain standard errors of estimates
- Also provides approximate confidence intervals for population parameters



#### Why the Bootstrap Cannot Estimate Test Error

- In k-fold cross-validation, the k-1 training folds and validation set in each iteration do not overlap
- When using the bootstrap to estimate test error, suppose each resampled sample is used for training and the original sample for validation. Each resampled sample overlaps substantially with the original sample (about two-thirds), causing a severe underestimate of the true test error


### Comparing Methods
| Feature | Bootstrap | Cross-validation | Validation set approach |
|---------------------|-------------------------------|-------------------------------|---------------------------|
| **Data utilization** | About 63.2% of the data in each generated sample are used for training; repeated resampling covers all the data. | Only part of the data is used for testing each time, and the remainder for training. | A portion is held out as a validation set, wasting some data. |
| **Evaluation reliability** | Slightly lower, because generated samples may be distorted. | More reliable, because all data participate in training and testing. | Results may be unstable due to random splitting. |
| **Computational cost** | Low: each iteration only generates a sample and trains one model. | High: requires repeated model training and testing. | Relatively low: train one model and test once. |
| **Applicable scenarios** | Particularly suitable for small datasets. | Suitable when a more reliable evaluation is needed, especially with small datasets. | Quick evaluation of large datasets. |
| **Wastes data?** | No; all data are used repeatedly. | No; all data are used. | Yes; the validation set does not participate in training. |

![](/assets/Gaotong/图片9.png)



## Chapter 6 Linear Model Selection and Regularization



Reasons to replace least squares with other fitting methods: other methods provide **higher prediction accuracy** and **better model interpretability**

**Prediction accuracy**

- If n is not much greater than p, least squares may overfit
- If p>n, least squares coefficient estimates are not unique, variance is infinite, and least squares cannot be used

<u>Improvement: **constrain** or **shrink** the coefficients being estimated, sacrificing bias while substantially reducing estimator variance</u>

**Model interpretability**

- In multiple regression models, several variables often have no linear relationship with the response, adding complexity while being irrelevant to the model
- Removing irrelevant features yields a more interpretable model, whereas least squares has difficulty setting coefficients to 0

<u>Improvement: automatically perform **feature selection** or **variable selection** to filter out irrelevant variables</u>

![](/assets/Gaotong/6_1.png)



### Subset Selection

#### Best Subset Selection

For k=1,2,...,p: fit $C_p^k$ models containing k predictors, and choose the model with the smallest RSS or largest $R^2$ among these $C_p^k$ models

Then choose the best of these models using cross-validation prediction error, $C^p(AIC)$, $BIC$, or adjusted $R^2$

- Obvious drawback: computationally infeasible when p is relatively large



#### Stepwise Selection

Stepwise selection includes **forward stepwise selection** and **backward stepwise selection**

##### Forward Stepwise Selection

For k=1,2,...,p: choose from p-k models (adding one variable to the previous model), and select the model with the smallest RSS or largest $R^2$ among these p-k models

Then choose the best of these models using cross-validation prediction error, $C^p(AIC)$, $BIC$, or adjusted $R^2$

##### Backward Stepwise Selection

For k=p,p-1,...,1: choose from k models (removing one variable from the previous model), and select the model with the smallest RSS or largest $R^2$ among these p-k models

Then choose the best of these models using cross-validation prediction error, $C^p(AIC)$, $BIC$, or adjusted $R^2$



#### Criteria for Selecting the Best Model

$C_p$, $AIC$, $BIC$, and adjusted $R^2$
$$
C_p=\frac{1}{n}(RSS+2d\hat{σ}^2)
$$

$$
AIC=\frac{1}{n\hat{σ}^2}(RSS+2d\hat{σ}^2)
$$

$$
BIC=\frac{1}{n}(RSS+log(n)d\hat{σ}^2)
$$

$$
Adjusted R^2=1-\frac{RSS/(n-d-1)}{TSS/(n-1)}
$$

### Shrinkage Estimation Methods

####  Ridge Regression (L2 Regularization)

Similar to least squares, but with an added shrinkage penalty
$$
\sum_{i=1}^{n}(y_i-β_0-\sum_{j=1}^{p}β_jx_{ij})^2+λ\sum_{j=1}^{p}β_j^2=RSS+λ\sum_{j=1}^{p}β_j^2
$$
λ≥0 is a tuning parameter. The smaller λ is, the greater the smoothness, the smaller the bias, and the larger the variance

※ It is best to standardize predictors before using ridge regression



#### Lasso (L1 Regularization)

$$
\sum_{i=1}^{n}(y_i-β_0-\sum_{j=1}^{p}β_jx_{ij})^2+λ\sum_{j=1}^{p}|β_j|=RSS+λ\sum_{j=1}^{p}|β_j|
$$

λ≥0 is a tuning parameter. The smaller λ is, the greater the smoothness, the smaller the bias, and the larger the variance



#### Equivalent Problems for Ridge Regression and Lasso

Lasso regression is equivalent to solving
$$
\mathop{minimize}\limits_{β}\{\sum_{i=1}^{n}(y_i-β_0-\sum_{j=1}^{p}β_ix_{ij})^2\},\sum_{j=1}^{p}|β_j|≤s
$$
Ridge regression is equivalent to solving
$$
\mathop{minimize}\limits_{β}\{\sum_{i=1}^{n}(y_i-β_0-\sum_{j=1}^{p}β_ix_{ij})^2\},\sum_{j=1}^{p}β_j^2≤s
$$
![](/assets/Gaotong/6_2.png)

The figure combines the algebraic and geometric representations of the expressions above. The black region is the region ≤s, and the ellipses are RSS contours



#### Bayesian Interpretations of Ridge Regression and Lasso

Ridge regression corresponds to the density function of a Gaussian distribution

Lasso corresponds to the density function of a Laplace distribution



### Dimension Reduction Methods

#### Principal Component Regression (PCA)

See Chapter 10



#### Partial Least Squares (PLS)

Partial least squares uses information from the response variable Y to select new variables

#### Differences Between PCA and PLS
| **Property** | **PCA (Principal Component Analysis)** | **PLS (Partial Least Squares)** |
|---------------------|------------------------------------------|---------------------------------------|
| **Learning type** | Unsupervised learning | Supervised learning |
| **Input data** | Only \( X \) | \( X \) and \( Y \) |
| **Objective** | Maximize the variance of \( X \) | Explain both the variance of \( X \) and the \( X \)-\( Y \) relationship |
| **Projection direction** | Based on the covariance matrix of \( X \) | Based on the covariance matrix of \( X \) and \( Y \) |
| **Applications** | Data dimension reduction, compression, denoising | Regression, prediction, multivariate analysis |
| **Output** | Reduced-dimensional features unrelated to \( Y \) | Reduced-dimensional features strongly related to \( Y \) |


### Regression with High-Dimensional Data

Fitting nonsmooth least squares models plays a major role in high dimensions:

- Regularization or shrinkage is crucial in high-dimensional problems
- Appropriate tuning parameters are essential for good predictions
- Test error increases with data dimensionality unless the added features are genuinely related to the response




## Chapter 7 Nonlinear Models



### Polynomial Regression


$$
y=β_0+β_1x_i+β_2x_i^2+β_3x_i^3+...+β_dx_i^d+ε_i
$$


### Step Functions

Create cutpoints $c_1,c_2,...,c_K$, then construct K+1 new variables: $C_0(X)=I(X<c_1),...,C_K(X)=I(c_k≤X)$
$$
y_i=β_0+β_1C_1(x_i)+β_2C_2(x_i)+...+β_KC_K(x_i)+ε_i
$$

### Basis Functions

Polynomial and step-function regression models are actually special cases of basis function methods, modeling functional transformations $b_1(X),b_2(X),...,b_K(X)$ of the variable X
$$
y_i=β_0+β_1b_1(x_i)+β_2b_2(x_i)+...+β_Kb_K(x_i)+ε_i
$$


### Regression Splines

Fit different polynomial functions in different regions, as represented below

![](/assets/Gaotong/7_1.png)

An unconstrained cubic spline with K knots produces 4K+4 degrees of freedom

A cubic spline with K knots produces K+4 degrees of freedom (because three constraints are added at each knot: continuity, continuous first derivative, and continuous second derivative)

It can also be represented using spline basis functions
$$
y_i=β_0+β_1b_1(x_i)+β_2b_2(x_i)+...+β_{K+3}b_{K+3}(x_i)+ε_i
$$


#### Truncated Power Basis

In the basis function expression above, different basis functions can yield equivalent cubic splines. For example, the truncated power basis starts with a cubic polynomial basis ($x,x_2,x_3$), then adds a truncated power basis function at each knot

![](/assets/Gaotong/7_2.png)

Where ξ is a knot



#### Determining the Number and Locations of Knots

Determine them using cross-validation: first remove 10% of the data, fit using the remaining data, then predict the removed portion (10-fold cross-validation), and finally calculate the overall cross-validation RSS. Repeat the entire process for different numbers of knots K



Regression splines usually give better and more stable results than polynomial regression. They obtain stable estimates by fixing the degrees of freedom while introducing more knots

### Smoothing Splines

Without constraints on $g(x_i)$, one can only obtain an RSS of 0; such a function severely overfits the data. What is actually needed is a g that makes RSS as small as possible while keeping the curve as smooth as possible (fewer abrupt changes, decreasing smoothness)

This can be achieved by minimizing the following expression
$$
\sum_{i=1}^{n}(y_i-g(x_i))^2+λ\int g''(t)^2dt
$$
As λ increases from 0 to ∞, the effective degrees of freedom $df_{λ}$ decrease from n to 2

### Local Regression

Select the proportion s=k/n of data $x_i$ closest to $x_0$

Assign the selected data weights $K_{i0}=K(x_i,x_0)$: points farthest from $x_0$ have weight 0, and the closest points have the highest weights

Fit weighted least squares regression at $x_i$ using the defined weights

Obtain the fitted result at $x_0$ using $\hat{f}(x_0)=\hat{β}_0+\hat{β}_1x_0$



### Generalized Additive Models

Replace each variable with a nonlinear function
$$
y_i=β_0+f_1(x_{i1})+f_2(x_{i2})+...+f_p(x_{ip})+ε_i
$$

#### Advantages and Limitations of GAMs

- Allow each $X_i$ to fit a nonlinear $f_i$. Nonlinear fitted models can predict more accurately, and the additive model lets us observe one variable's effect on Y while holding other variables constant

- The limitation is that the form is restricted to being additive

#### GAMs for Classification

Simply use the log odds from logistic regression
$$
log(\frac{p(X)}{1-p(X)})=β_0+f_1(X_1)+f_2(X_2)+...+f_p(X_p)
$$

$$
p(X)=Pr(y>n|f_1(X),f_2(X),f_3(X)...)
$$








## Chapter 8 Tree-Based Methods



### Basic Concepts of Decision Trees

#### Regression Trees

Steps for building a regression tree:

1.Divide the predictor space (the set of possible values of X1...Xp) into J nonoverlapping regions R1...Rj

2.Make the same prediction for each observation falling in Rj, equal to the arithmetic mean of training responses in Rj. For a classification tree, assign the most frequent class in that region

Calculate the RSS of the decision tree model:
$$
\sum_{j=1}^{J}\sum_{i∈Rj}(y_i-\hat{y}_{R_j})^2
$$
![](/assets/Gaotong/图片22.png)
#### Classification Trees

Classification trees resemble regression trees, but RSS cannot be used as the evaluation criterion; use classification error rate, Gini index, or cross-entropy instead

Classification error rate (classification error rate)
$$
E=1-\mathop{max}\limits_{p}(\hat{p}_{mk})
$$
Gini index (Gini index)
$$
G=\sum_{k=1}^{K}\hat{p}_{mk}(1-\hat{p}_{mk})
$$
A small value means that almost all observations in a node come from the same class.
Cross-entropy (cross-entropy)
$$
D=-\sum_{k=1}^{K}\hat{p}_{mk}log\hat{p}_{mk}
$$
Similar to the Gini index, if node m has high purity (data come evenly from different classes), cross-entropy is small.

#### Classification Metrics
> Consider the Gini index, classification error, and cross-entropy in a simple two-class classification setting. Create a plot expressing these quantities as functions of pm1.
![](/assets/Gaotong/图片10.png)

### Tree Pruning

The above approach predicts well on the training set but may overfit. A better strategy is to grow a very large tree $T_0$, then obtain subtrees through pruning

The purpose of pruning is to select the subtree that minimizes test set prediction error

**Cost complexity pruning**, also called **weakest link pruning**, considers a sequence of subtrees indexed by a nonnegative tuning parameter α, rather than every possible subtree. Each value of α corresponds to a subtree $T⊂T_0$; for fixed α, its corresponding subtree minimizes the following expression
$$
\sum_{m=1}^{|T|}\sum_{x_i∈Rm}(y_i-\hat{y}_{R_m})^2+α|T|
$$
$|T|$ denotes the number of terminal nodes. The tuning coefficient α controls the trade-off between subtree complexity and fit to the training data. As α increases, model bias increases and variance decreases

Pruning procedure:

```
(1)Use recursive binary splitting to grow a large tree on the training set, stopping only when the number of observations in a terminal node falls below a specified minimum
(2)Apply cost complexity pruning to the large tree to obtain a sequence of optimal subtrees as a function of α
(3)Choose α using K-fold cross-validation. Specifically, divide the training set into K folds. For every k=1,...,K:
	(a)Repeat steps 1 and 2 on all training data outside fold K, obtaining subtrees corresponding one-to-one with α
	(b)Calculate the mean squared prediction error of these subtrees on fold k
	After these operations, each α has K corresponding mean squared prediction errors. Average these K values and choose the α minimizing average error
(4)Identify the subtree in step 2 corresponding to the selected value of α
```



### Evaluating Decision Trees

#### Comparing Trees and Linear Models

Linear regression assumes the following model form:
$$
f(X)=β_0+\sum_{j=1}^{P}X_jβ_j
$$
The model form for regression trees is:
$$
f(X)=\sum_{m=1}^{M}c_m*1_{(X∈R_m)}
$$
When the true model is linear, linear models perform better; when the true model is complex and highly nonlinear, tree methods perform better



#### Advantages and Disadvantages of Trees
Advantages:
- Highly interpretable, easier to explain than linear regression
- Closer to human decision-making patterns
- Can be represented graphically and easily explained by nonexperts
- Can directly handle qualitative predictors without creating dummy variables


Disadvantages:
- Prediction accuracy is generally lower than that of other regression and classification methods



### Bagging, Random Forests, and Boosting

#### Bagging

##### Basic Concepts

Basic idea/purpose: averaging a set of observations can reduce variance

Draw multiple training sets from the population, build a predictive model for each, then average the resulting predictions
$$
\hat{f}_{avg}(x)=\frac{1}{B}\sum_{b=1}^{B}\hat{f}^b(x)
$$
Specific averaging method: majority vote (majority vote), using the most frequent class among B predictions as the overall prediction

##### Out-of-Bag Error Estimation

On average, each tree uses about two-thirds of the observations. The remaining unused third are called that tree's out-of-bag (out-of-bag, OOB) observations

Use all trees for which observation i is OOB to predict its response, giving B/3 predictions for observation i. Calculate the overall OOB mean squared error (for regression) or classification error (for classification) from these values. The resulting OOB error is an effective estimate of the bagging model's test error

##### Variable Importance

The variables giving the greatest average reduction in the Gini index



#### Random Forests

##### Basic Concepts

Basic idea/purpose: root splits are almost always based on the most important predictor, making trees drawn in bagging highly correlated. Randomly selecting variables at each split decorrelates the trees and reduces model variance

Whenever considering a split in a tree, randomly select m of the p variables as candidates (a fresh random selection each time). The split can only be chosen from these m variables, usually $m≈\sqrt{p}$



#### Boosting

##### Basic Concepts

Purpose: lower the learning rate and iterate gradually to improve model prediction

1.For every i in the training set, set $\hat{f}(x=0)$, $r_i=y_i$

2.Repeat the following for $b=1,2,...,B$

​	(a)Build a tree $\hat{f}^b$ with d splits on the training data $(X,r)$

​	(b)Add the shrunken new tree to the model to update $\hat{f}$:
$$
\hat{f}(x)⬅\hat{f}(x)+λ\hat{f}^b(x)
$$
​	(c)Update the residuals:
$$
r_i⬅r_i-λ\hat{f}^b(x)
$$
3.Output the boosted model:
$$
\hat{f}(x)=\sum_{b=1}^{B}λ\hat{f}^b(x)
$$

##### Three Parameters

(1)Total number of trees B: unlike bagging and random forests, a very large B may overfit, but this develops slowly. Choose B using cross-validation

(2)Shrinkage parameter λ, a very small positive value: controls learning speed, often 0.01 or 0.001. A very small λ requires a larger B

(3)Number of splits d in each tree: controls model complexity and represents interaction depth. d=1 (each tree is a stump) often works very well. Smaller trees are more interpretable; using stumps yields a so-called additive model

---

## Chapter 9 Support Vector Machines



### Maximal Margin Classifier

#### Hyperplanes

For example, a two-dimensional hyperplane:
$$
β_0+β_1X_1+β_2X_2=0
$$
A p-dimensional hyperplane:
$$
β_0+β_1X_1+β_2X_2+...+β_pX_p=0
$$
Classify data points using a hyperplane
$$
β_0+β_1X_1+β_2X_2+...+β_pX_p>0, if y_i=1
$$

$$
β_0+β_1X_1+β_2X_2+...+β_pX_p<0, if y_i=-1
$$

Equivalent to
$$
y_i(β_0+β_1X_1+β_2X_2+...+β_pX_p)>0
$$

#### Maximal Margin Hyperplane

In a sense, the midline of the widest slab that can be inserted between the two classes

Constructing a maximal margin classifier means solving the following optimization problem
$$
\mathop{maximize}\limits_{β_0,β_1,...,β_p}M
$$
Subject to
$$
\sum_{j=1}^{p}β_j^2=1
$$

$$
y_i(β_0+β_1X_{i1}+β_2X_{i2}+...+β_pX_{ip})≥M,i=1,...,n
$$

M is greater than 0 and represents the hyperplane's margin. The optimization problem finds $β_0,β_1,...,β_p$ that maximize M

Linear inseparability may occur

### Support Vector Classifier

To make the classifier's classification of individual observations more stable and classify most training observations better, misclassification is allowed
$$
\mathop{maximize}\limits_{β_0,β_1,...,β_p}M
$$
Subject to
$$
\sum_{j=1}^{p}β_j^2=1
$$

$$
y_i(β_0+β_1X_{i1}+β_2X_{i2}+...+β_pX_{ip})≥M(1-ε_i)
$$

$$
ε_i≥0,\sum_{i=1}^{n}ε_i≤C
$$

C is a nonnegative tuning parameter. Increasing C allows more points to cross the margin, decreases variance, and increases bias

$ε_i$ is a slack variable, allowing a small number of observations to lie on the wrong side of the margin or hyperplane
#### Maximal Margin Classifier
Among all separating hyperplanes, find the one that maximizes the gap or margin between the two classes.

First calculate each training observation's distance to a separating hyperplane and take the minimum, called the margin (margin). The separating hyperplane with the largest margin is the maximal margin hyperplane.

Then classify test samples by determining which side of this maximal margin hyperplane they lie on. This is the maximal margin classifier.
![](/assets/Gaotong/图片11.png)

#### Support Vectors


Observations lying exactly on the margin or on the wrong side of it are called **support vectors**; only these observations affect the support vector classifier

#### Support Vector Classifier
Only requires that the hyperplane almost separate the classes, using a so-called soft margin ( soft
margin) . The extension of the **maximal margin classifier** to linearly inseparable
cases is called the support vector classifier (support vector classifier).
![](/assets/Gaotong/图片12.png)
##### Soft Margin Constraints
$$
y_i(β_0+β_1x_{i1}+β_2x_{i2}+...+β_1p_{ip})≥M(1-ε_i)
$$
$$
ε_i≥0,\sum_{i=1}^{n}ε_i≤C,\sum_{j=1}^{p}β_{j}^2=1
$$
How can C be adjusted to constrain 𝜖𝑖 so that violations of the hyperplane remain acceptable?
𝜖𝑖: 0, correct margin; >0, wrong margin; >1 (the right-hand side is negative), wrong side of the hyperplane.


C: 0, all 𝜖𝑖 are 0, and crossing the margin is forbidden; >0, at most C observations can fall on the wrong side of the hyperplane, because each such observation has 𝜖𝑖>1 (because it must be negative). The number crossing the margin cannot be specified
![](/assets/Gaotong/图片13.png)

#### Classification with Nonlinear Decision Boundaries

If the relationship between predictors and the response is nonlinear, higher-order polynomials of predictors can expand the feature space

For example, use 2p features (including quadratic terms) to obtain a support vector classifier:
$$
\mathop{maximize}\limits_{β_0,β_{11},β_{12}，...,β_{p1}，β_{p2},ε_1,ε_2,...,ε_n}M
$$
Subject to
$$
y_i(β_0+\sum_{j=1}^{p}β_{j1}x_{ij}\sum_{j=1}^{p}β_{j2}x_{ij}^2)≥M(1-ε_i)
$$

$$
ε_i≥0,\sum_{i=1}^{n}ε_i≤C,\sum_{j=1}^{p}\sum_{k=1}^{2}β_{jk}^2=1
$$
![](/assets/Gaotong/图片14.png)
### Support Vector Machines

An extension of the support vector classifier, using **kernel functions** to expand the feature space

Inner product: the **inner product** of two p-dimensional vectors a and b is defined as
$$
<x_i,x_{i'}>=\sum_{j=1}^{p}x_{ij}x_{i'j}
$$

##### Linear Support Vector Classifier

A linear support vector classifier can be described as
$$
f(x)=β_0+\sum_{i=1}^{n}α_i<x,x_i>
$$
The expression has n parameters $α_i$, one per training observation


To estimate $α_i$ and $β_0$, only the inner products $<x_i,x_{i'}>$ of the $C_n^2$ pairs of all training observations are needed

Note: observations that are not support vectors have $α_i$=0

Replace the inner product with a general form $K(x_i,x_{i'})$, where K is a kernel function measuring similarity between observations

For example, use the simple kernel function $K(x_i,x_{i'})=\sum_{j=1}^{p}x_{ij}x_{i'j}$ (**linear kernel function**), which is the inner product of $x_i$ and $x_{i'}$

###### Kernel Functions

A kernel function's main role is to implicitly map data from the original input space to a higher-dimensional feature space, where the data may become linearly separable, allowing a linear classifier to solve the original nonlinear problem.

##### Polynomial Kernel with d Degrees of Freedom

$$
K(x_i,x_{i'})=(1+\sum_{j=1}^{p}x_{ij}x_{i'j})^d
$$

Compared with a standard linear kernel, it can generate smoother decision boundaries

Combining a support vector classifier with such a nonlinear kernel gives a **support vector machine**

In this case the form of the nonlinear kernel function is $f(x)=β_0+\sum_{i∈S}α_iK(x,x_i)$

##### Radial Kernel

$$
K(x_i,x_{i'})=exp(-γ\sum_{j=1}^{p}(x_{ij}-x_{i'j})^2)
$$

The principle is based on Euclidean distance: training observations far from a test observation have little influence. In a sense, the radial kernel is a local method



##### Advantages of Using Kernels

Less computation

- A kernel only needs to calculate $K(x_i,x_i')$ for $C_n^2$ distinct pairs $i,i'$
- There is no explicit computation in the expanded feature space





### Multiclass SVM(support vector machine)

![](/assets/Gaotong/图片16.png)
![](/assets/Gaotong/图片15.png)



## Chapter 10 Unsupervised Learning
### Principal Component Analysis PCA
PCA produces a low-dimensional representation of a dataset. It finds a sequence of uncorrelated linear combinations of variables with maximum variance.
#### Standardization
$$
𝑍_1=𝜙_{11} 𝑋_1+𝜙_{21} 𝑋_2+…+𝜙_{p1} 𝑋_𝑝
$$
![](/assets/Gaotong/图片17.png)
Principal components are affected by the choice of measurement units, which can make results arbitrary. Usually, each variable should be standardized to have variance 1 before performing PCA.
![](/assets/Gaotong/图片18.png)
### Clustering
Clustering (clustering) is a widely used technique for finding subgroups (subgroups) or clusters (clusters) in a dataset.

#### K-Means Clustering(K-means clustering)
Attempts to partition observations into a prespecified number of clusters.
![](/assets/Gaotong/图片19.png)
The idea of K-means clustering is that a good clustering method makes within-cluster variation (within-cluster variation) as small as possible.
Algorithm
>1. Randomly assign each observation a number from 1 to K. These numbers can be viewed as initial cluster assignments.
>2. Repeat the following until cluster assignments stop changing:
>2.1 Compute the centroid of each of the K clusters. The kth centroid (centroid) is the mean vector of the p-dimensional observation vectors in cluster k.
>2.2 Assign each observation to the cluster with the nearest centroid (defining “nearest (closest)” using Euclidean distance).

#### Hierarchical Clustering(hierarchical clustering)
The desired number of clusters need not be specified beforehand. We eventually determine the number by analyzing a tree representation of the observations, called a dendrogram (dendrogram). Looking at the dendrogram also immediately reveals classifications with any number of clusters from 1 to 𝑛.

Algorithm
>  Starting at the bottom of the dendrogram, regard each of the 𝑛 observations as its own cluster
 Merge the two most similar clusters, leaving 𝑛−1 clusters;
 Then merge the two most similar clusters again, leaving 𝑛−2 clusters;
 Continue until all observations belong to a single cluster

 ![](/assets/Gaotong/图片20.png)


![](/assets/Gaotong/图片21.png)






##  Chapter 11 Evaluation of the Models
###  Bias-Variance and Smoothness-Interpretability Trade-offs of the Models



####  Bias-Variance Trade-off

| Model | Lower bias, higher variance | Lower variance, higher bias |
| -------------- | ------------------ | ------------------ |
| Linear regression | More coefficients | Fewer coefficients |
| K-nearest neighbors (KNN) | Decrease K | Increase K |
| Ridge regression/Lasso | Decrease λ | Increase λ |
| Polynomial regression | Increase highest degree | Decrease highest degree |
| Step functions | More cutpoints | Fewer cutpoints |
| Regression splines | Increase degrees of freedom | Decrease degrees of freedom |
| Smoothing splines | Decrease λ | Increase λ |
| Local regression | Decrease proportion s | Increase proportion s |
| Generalized additive models | -- | -- |
| Decision trees | Decrease α | Increase α |
| Support vector classifiers | Decrease C/increase cost | Increase C/decrease cost |



####  Smoothness-Interpretability Trade-off

![](/assets/Gaotong/0_1.png)

###  Differences Between Confidence Intervals and Prediction Intervals
Differences

| **Property** | **Confidence Interval (CI)** | **Prediction Interval (PI)** |
|-----------------------|-----------------------------------------------|-------------------------------------------|
| **Purpose** | Estimate the range of the **population mean** | Estimate the range of an **individual predicted value** |
| **Contents** | Only model uncertainty (standard error $SE$) | Model uncertainty + inherent data variation ($\sigma$) |
| **Interval width** | Relatively narrow | Relatively wide |
| **Applications** | Describe the accuracy of model predictions of the population mean | Predict the possible range of a new data point |
| **Interpretation** | “At the 95% confidence level, the true mean falls within the interval.” | “At the 95% confidence level, a future value falls within the interval.” |

---


Common penalty terms
Support vector machines(lamba=C, increasing C increases the soft margin, decreases variance, and increases bias)
Lasso(increasing lamba reduces the number of variables and coefficients, approaches linearity, decreases variance, and increases bias)
Ridge regression(increasing lamba reduces the number of variables and coefficients, approaches linearity, decreases variance, and increases bias)
Smoothing splines(as λ increases from 0 to ∞, effective degrees of freedom $df_{λ}$ decrease from n to 2; degrees of freedom decrease, approaching linearity, decreasing variance, and increasing bias)
