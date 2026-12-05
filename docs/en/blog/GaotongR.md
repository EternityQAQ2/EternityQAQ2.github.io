---
title: Dalian University of Technology - Advanced Statistical Methods Course - Common R Commands Reference
tags:
  - DUT
  - Advanced Statistical Methods
createTime: 2024/05/14 22:38:53
permalink: /en/blog/ipcfkjmd/
---
# Common R Commands Reference
This document covers commonly used R code.

#### General Code
```R
a<- c(1,2) # Add 1 and 2 to the array a.
confint(model, level = 0.95) # 95% confidence interval
summary(model) # Summarize a model
abline(model,col = 'red') # Draw a line
# Add a legend
legend("topleft", legend=c("Least-squares line", "Population regression line"), col=c("red", "blue"), lwd=2)
cor(as.data.frame(lapply(Weekly, as.numeric))) # Examine correlations between variables
# Confusion matrix
table(pred.OJ,test.set$Purchase)
```
#### Linear
```R
model <- lm(mpg ~ horsepower, data = Auto) # Linear regression 
model2 = lm(y~x+0)# Simple linear regression without an intercept
 
```
#### Linear Polynomials

```R
poly_features <- poly(x, degree = 3)
```

#### Logistic Regression
```R
glm.fit=glm(Direction~Lag1+Lag2+Lag3+Lag4+Lag5+Volume,data=Weekly,family=binomial)
```
#### LDA
```R
lda.fit=lda(Direction~Lag2,data=Weekly,subset=train)
```

#### QDA
```R
qda.fit=qda(Direction~Lag2,data=Weekly,subset=train)
```

#### KNN
```R
knn.pred=knn(train.X, test.X, train.Y, k=1)
```

#### Writing Functions
```R
Power3=function(x, a){
  return(x^a)
}
res=Power3(3, 8)
print(res)
```


#### Bootstrap
```R
# The dataset is Default, the sampling function is boot.fn, and the number of resamples is 150
boot(Default, boot.fn, 150)
```
#### Cross-Validation
This line calls cv.glm() to perform cross-validation on the model, dividing the dataset Data into multiple subsets and using them to evaluate model performance.   delta is the returned result, containing the model's cross-validation error (CV error).
Cross-validation estimates the model's ability to generalize to new data by calculating errors during training and validation.
The $delta returned by cv.glm() generally contains two values: the first is cross-validation bias, and the second is the standard error.

```R
cv.glm(Data, glm.fit)$delta
# Cross-validation for a tree
cv.carseats = cv.tree(tree.carseats)
```
#### Best Subset Selection
```R
reg.fit = regsubsets(Y~.,data=df,nvmax=10)
reg.fit.fw = regsubsets(Y~.,data=df,nvmax=10,method='forward')  
# Choose forward selection
# Backward stepwise selection
reg.fit.bw = regsubsets(Y~.,data=df,nvmax=10,method='backward')
```

#### lasso
```R
# lasso model on the training set
lasso.train = glmnet(x[train,], y[train], alpha=1)
#alpha=1: Specify Lasso regression as the regularization type
```


#### Ridge Regression
```R
ridge.mod = glmnet(x[train,],y[train],alpha=0,lambda=grid)
# alpha=0 Ridge regression
```


#### PCR Principal Component Regression
```R
# Principal component regression model
pcr.fit = pcr(Apps~., data=College, subset=train, scale=T, validation="CV")
```
#### PLS Partial Least Squares
```R
# Partial least squares regression
pls.fit = plsr(Apps~., data=College, subset=train, scale=T, validation="CV")
```



#### Cubic Model
```R
# Use the poly function to fit a cubic model of nox~dis
glm.fit = glm(nox~poly(dis,3), data=Boston)
```


#### Regression Splines
```R
# df=4 Regression spline with 4 degrees of freedom
spline.fit = lm(nox~bs(dis,df=4), data=Boston)
```

#### gam Generalized Additive Models
```R
gam.m1 = gam(Outstate~Private+s(Room.Board,4)+s(PhD,4)+s(perc.alumni,4)+s(Expend,4)+s(Grad.Rate,4), data=college_train)
```

#### Decision Trees
```R
# Regression decision tree with Carseats as the response variable
tree.carseats = tree(Sales~.,data=train.set)
```

#### Bagging
```R
# Bagging model
set.seed(123)
bagging_model <- bagging(Species ~ ., data = iris, nbagg = 50)
# Or use a random forest with p=m
bag.carseats = randomForest(Sales~.,data=train.set,mtry=10,importance=T)
```
#### Random Forests
```R
# Random forest model
set.seed(123)
rf_model <- randomForest(Species ~ ., data = iris, ntree = 50, mtry = 2)
```

#### Pruning
```R
prune.OJ = prune.misclass(tree.OJ,best=5)
# best = 5 leaves 5 leaf nodes
```

#### Boosting
```R
boost.Hitters = gbm(Salary~., data=train.set,distribution = "gaussian", n.trees = 1000, interaction.depth = 4,shrinkage = i)
# gbm() is the core function for Gradient Boosted Trees (Gradient Boosted Trees), used to build ensemble models by iteratively training a series of weak learners (usually regression trees) to minimize prediction error.
```


#### Support Vector Machines SVM
```R
tune.out=tune(svm,y~.,data = train.set,kernel='linear',
              ranges=list(cost=c(0.001,0.01,0.1,1,5,10,100)))
bestmod=tune.out$best.model
#  tune() function: tune the hyperparameters of a support vector machine model (Grid Search).
# Fit an svm with a radial kernel
tune.out=tune(svm, y~., data=df, kernel='radial',
              ranges=list(cost=c(0.1,1,10,100,1000),gamma=c(0.5,1,2,3,4)))
```
 #### Principal Component Analysis(PCA)
```R
pr.out2 = prcomp(simulated.data)
```

 #### K-Means Clustering
```R
# K-means clustering with K=3
kmeans.out = kmeans(simulated.data, 3, nstart = 60)
table(class, kmeans.out$cluster)
```


