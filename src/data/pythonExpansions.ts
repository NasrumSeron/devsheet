import { CheatsheetTopic } from '../types/cheatsheet';

export const scikitLearnTopic: CheatsheetTopic = {
  id: 'scikit-learn',
  title: 'Scikit-Learn',
  shortTitle: 'Scikit-Learn',
  categoryLabel: 'Python ML Expansion · Classical Machine Learning',
  group: 'expansion',
  parentId: 'python',
  summary:
    'Python’s standard toolkit for classical machine learning on structured table data—classification (yes/no, categories), regression (predicting numbers), and clustering (finding natural groups).',
  whenToUse:
    'Reach for Scikit-Learn when your data looks like a Pandas spreadsheet (customer churn, housing prices, fraud scoring, survey segments) and you want fast, interpretable models without needing a GPU.',
  everydayAnalogy:
    'Every Scikit-Learn model follows the same three-button routine: .fit() learns from examples, .predict() makes guesses on new rows, and .score() grades how well it did.',
  sections: [
    {
      id: 'sk-split-prep',
      title: 'Splitting & Preparing Data',
      libraryName: 'Scikit-Learn',
      purpose:
        'Separate practice data from a held-out exam set so you measure honest real-world accuracy, and standardize numeric scales cleanly.',
      entries: [
        {
          id: 'sk-train-test',
          level: 'beginner',
          title: 'Split dataset into training and testing sets',
          command:
            'from sklearn.model_selection import train_test_split\n\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y, test_size=0.2, random_state=42, stratify=y\n)',
          explanation:
            'Holds back 20% of rows as an unseen final test. Use stratify=y for classification so both splits keep the same class proportions.',
          keywords: ['sklearn', 'train_test_split', 'split', 'validation', 'stratify'],
        },
        {
          id: 'sk-pipeline',
          level: 'next',
          title: 'Prevent data leakage with a Pipeline',
          command:
            'from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\nmodel = make_pipeline(StandardScaler(), LogisticRegression())\nmodel.fit(X_train, y_train)',
          explanation:
            'Chains preprocessing (scaling numbers to the same range) and the model into one unit so scaling rules are learned strictly from training data.',
          caution:
            'Always fit scalers and encoders only on X_train—fitting on the full dataset leaks test answers into training.',
          keywords: ['sklearn', 'pipeline', 'scaler', 'preprocessing', 'leakage'],
        },
        {
          id: 'sk-column-transformer',
          level: 'next',
          title: 'Handle mixed numeric and text-category columns',
          command:
            'from sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import OneHotEncoder, StandardScaler\n\nprep = ColumnTransformer([\n    ("num", StandardScaler(), ["age", "income"]),\n    ("cat", OneHotEncoder(handle_unknown="ignore"), ["region"]),\n])',
          explanation:
            'Applies scaling to number columns and turns text categories (like "West", "East") into 0/1 indicator columns automatically.',
          keywords: ['sklearn', 'onehot', 'categorical', 'columntransformer', 'encode'],
        },
      ],
    },
    {
      id: 'sk-models',
      title: 'Common Models (Fit & Predict)',
      libraryName: 'Scikit-Learn',
      purpose:
        'Reliable starter algorithms covering classification (labels), regression (continuous numbers), and unsupervised clustering.',
      entries: [
        {
          id: 'sk-random-forest',
          level: 'beginner',
          title: 'Classification with Random Forest',
          command:
            'from sklearn.ensemble import RandomForestClassifier\n\nclf = RandomForestClassifier(n_estimators=200, random_state=42)\nclf.fit(X_train, y_train)\npreds = clf.predict(X_test)\nprobs = clf.predict_proba(X_test)[:, 1]',
          explanation:
            'Combines 200 decision trees to predict categories with strong out-of-the-box accuracy and minimal feature tuning.',
          keywords: ['sklearn', 'random forest', 'classifier', 'classification', 'fit', 'predict'],
        },
        {
          id: 'sk-regression',
          level: 'beginner',
          title: 'Predict a continuous number (Regression)',
          command:
            'from sklearn.ensemble import HistGradientBoostingRegressor\n\nreg = HistGradientBoostingRegressor(random_state=42)\nreg.fit(X_train, y_train)\ny_pred = reg.predict(X_test)',
          explanation:
            'Fast gradient-boosted trees for predicting numbers like price, demand, or duration—handles missing values natively.',
          example: 'from sklearn.linear_model import Ridge   # Simple linear baseline',
          keywords: ['sklearn', 'regression', 'predict', 'gradient boosting', 'linear'],
        },
        {
          id: 'sk-kmeans',
          level: 'next',
          title: 'Group unlabeled rows into clusters (K-Means)',
          command:
            'from sklearn.cluster import KMeans\n\nkmeans = KMeans(n_clusters=4, n_init="auto", random_state=42)\nclusters = kmeans.fit_predict(X_scaled)',
          explanation:
            'Finds 4 natural customer or item segments automatically when you do not have pre-labeled answer columns.',
          keywords: ['sklearn', 'kmeans', 'clustering', 'unsupervised', 'segments'],
        },
      ],
    },
    {
      id: 'sk-evaluate-save',
      title: 'Evaluation, Tuning & Saving',
      libraryName: 'Scikit-Learn',
      purpose:
        'Check whether your model actually generalizes well, tune settings systematically, and save the trained model to disk.',
      entries: [
        {
          id: 'sk-metrics-cls',
          level: 'beginner',
          title: 'Grade a classification model thoroughly',
          command:
            'from sklearn.metrics import classification_report, confusion_matrix\n\nprint(confusion_matrix(y_test, preds))\nprint(classification_report(y_test, preds))',
          explanation:
            'Shows precision, recall, and F1 score per class—much safer than plain accuracy when classes are imbalanced.',
          keywords: ['sklearn', 'metrics', 'precision', 'recall', 'f1', 'confusion matrix'],
        },
        {
          id: 'sk-metrics-reg',
          level: 'beginner',
          title: 'Grade a regression model (MAE & R²)',
          command:
            'from sklearn.metrics import mean_absolute_error, r2_score\n\nprint("Avg error:", mean_absolute_error(y_test, y_pred))\nprint("R² score:", r2_score(y_test, y_pred))',
          explanation:
            'MAE tells you the average mistake in the original units (e.g., dollars); R² measures how much variation your model explains (1.0 is perfect).',
          keywords: ['sklearn', 'mae', 'rmse', 'r2', 'regression', 'evaluate'],
        },
        {
          id: 'sk-cv-grid',
          level: 'next',
          title: 'Cross-validate & search best hyperparameters',
          command:
            'from sklearn.model_selection import GridSearchCV\n\ngrid = GridSearchCV(\n    RandomForestClassifier(random_state=42),\n    param_grid={"max_depth": [5, 10, None], "n_estimators": [100, 300]},\n    cv=5,\n)\ngrid.fit(X_train, y_train)\nprint(grid.best_params_, grid.best_score_)',
          explanation:
            'Tests every combination of settings across 5 cross-validation folds to find the most reliable configuration automatically.',
          keywords: ['sklearn', 'gridsearch', 'cross validation', 'tuning', 'hyperparameters'],
        },
        {
          id: 'sk-joblib',
          level: 'next',
          title: 'Save and reload a trained model',
          command:
            'import joblib\n\njoblib.dump(model, "churn_model.joblib")\nloaded_model = joblib.load("churn_model.joblib")',
          explanation:
            'Writes your finished pipeline (preprocessing + model) to a single file so an app or API can load it without retraining.',
          keywords: ['joblib', 'save', 'load', 'export', 'deploy', 'model'],
        },
      ],
    },
  ],
};

export const tensorflowTopic: CheatsheetTopic = {
  id: 'tensorflow',
  title: 'TensorFlow & Keras',
  shortTitle: 'TensorFlow',
  categoryLabel: 'Python ML Expansion · Deep Learning',
  group: 'expansion',
  parentId: 'python',
  summary:
    'Google’s deep learning framework paired with the high-level Keras API for building, training, and deploying neural networks across images, audio, text, and complex time-series patterns.',
  whenToUse:
    'Choose TensorFlow/Keras over Scikit-Learn when working with unstructured data (images, text, audio), very large datasets, or custom neural network architectures accelerated by GPUs.',
  everydayAnalogy:
    'Keras lets you snap neural network layers together like LEGO bricks—stack layers, pick an optimizer and loss goal, then call .fit() to let the network refine itself over multiple study rounds (epochs).',
  sections: [
    {
      id: 'tf-basics',
      title: 'Environment Check & Tensors',
      libraryName: 'TensorFlow',
      purpose:
        'Verify TensorFlow sees your GPU/CPU and understand Tensors (multi-dimensional number arrays optimized for accelerators).',
      entries: [
        {
          id: 'tf-setup-gpu',
          level: 'beginner',
          title: 'Check TensorFlow version & GPU availability',
          command:
            'import tensorflow as tf\n\nprint("TF version:", tf.__version__)\nprint("GPUs:", tf.config.list_physical_devices("GPU"))',
          explanation:
            'Confirms TensorFlow is installed properly and whether a GPU accelerator is available to speed up training.',
          keywords: ['tensorflow', 'gpu', 'version', 'check', 'setup'],
        },
        {
          id: 'tf-tensors',
          level: 'beginner',
          title: 'Create tensors & convert from NumPy',
          command:
            'x = tf.constant([[1.0, 2.0], [3.0, 4.0]])\nprint(x.shape, x.dtype)\nback_to_np = x.numpy()',
          explanation:
            'Tensors behave very similarly to NumPy arrays, with built-in support for GPU math and automatic gradient tracking.',
          keywords: ['tensorflow', 'tensor', 'constant', 'numpy', 'shape'],
        },
      ],
    },
    {
      id: 'tf-build',
      title: 'Building Neural Networks (Keras)',
      libraryName: 'TensorFlow / Keras',
      purpose:
        'Assemble layers into a neural network using Sequential for straight pipelines or the Functional API for multi-branch architectures.',
      entries: [
        {
          id: 'tf-sequential',
          level: 'beginner',
          title: 'Build a stacked neural network (Sequential)',
          command:
            'from tensorflow import keras\nfrom tensorflow.keras import layers\n\nmodel = keras.Sequential([\n    layers.Input(shape=(16,)),\n    layers.Dense(64, activation="relu"),\n    layers.Dropout(0.2),\n    layers.Dense(1, activation="sigmoid"),\n])\nmodel.summary()',
          explanation:
            'Stacks an input layer, a 64-unit hidden layer, Dropout (reduces memorization/overfitting), and a binary output layer (0 to 1 probability).',
          keywords: ['keras', 'sequential', 'dense', 'dropout', 'layers', 'model'],
        },
        {
          id: 'tf-cnn',
          level: 'next',
          title: 'Image classifier blocks (Conv2D + Pooling)',
          command:
            'img_model = keras.Sequential([\n    layers.Input(shape=(128, 128, 3)),\n    layers.Rescaling(1.0 / 255),\n    layers.Conv2D(32, kernel_size=3, activation="relu"),\n    layers.MaxPooling2D(),\n    layers.GlobalAveragePooling2D(),\n    layers.Dense(5, activation="softmax"),\n])',
          explanation:
            'Scales pixel colors to 0–1, detects visual edges/shapes with Conv2D, condenses features, and outputs probabilities across 5 classes (softmax).',
          keywords: ['keras', 'cnn', 'conv2d', 'image', 'vision', 'softmax'],
        },
        {
          id: 'tf-compile',
          level: 'beginner',
          title: 'Compile with optimizer, loss & metrics',
          command:
            'model.compile(\n    optimizer=keras.optimizers.Adam(learning_rate=1e-3),\n    loss="binary_crossentropy",\n    metrics=["accuracy"],\n)',
          explanation:
            'Configures how the network learns: Adam adjusts weights efficiently, loss measures mistakes (use "mse" for regression, "sparse_categorical_crossentropy" for integer multi-class labels).',
          keywords: ['compile', 'adam', 'optimizer', 'loss', 'metrics', 'crossentropy'],
        },
      ],
    },
    {
      id: 'tf-train-deploy',
      title: 'Training, Callbacks, Data & Saving',
      libraryName: 'TensorFlow / Keras',
      purpose:
        'Train efficiently with automatic early stopping, feed large datasets smoothly via tf.data, and export finished models.',
      entries: [
        {
          id: 'tf-fit-callbacks',
          level: 'next',
          title: 'Train with EarlyStopping to prevent overfitting',
          command:
            'early_stop = keras.callbacks.EarlyStopping(\n    monitor="val_loss", patience=5, restore_best_weights=True\n)\n\nhistory = model.fit(\n    X_train, y_train,\n    validation_split=0.2,\n    epochs=50,\n    batch_size=32,\n    callbacks=[early_stop],\n)',
          explanation:
            'Trains up to 50 passes (epochs) over the data, automatically pausing if validation error stops improving for 5 rounds and rolling back to the best snapshot.',
          keywords: ['fit', 'train', 'epochs', 'earlystopping', 'callbacks', 'overfitting'],
        },
        {
          id: 'tf-data-pipeline',
          level: 'next',
          title: 'Stream & batch data efficiently with tf.data',
          command:
            'ds = tf.data.Dataset.from_tensor_slices((X_train, y_train))\nds = ds.shuffle(1000).batch(32).prefetch(tf.data.AUTOTUNE)',
          explanation:
            'Shuffles, batches, and pre-loads the next batch in the background while the GPU finishes the current step so training never stalls.',
          keywords: ['tf.data', 'dataset', 'batch', 'shuffle', 'prefetch', 'pipeline'],
        },
        {
          id: 'tf-eval-predict',
          level: 'beginner',
          title: 'Evaluate on test data & run predictions',
          command:
            'loss, acc = model.evaluate(X_test, y_test, verbose=0)\nprint(f"Test accuracy: {acc:.2%}")\n\nprobs = model.predict(X_new)',
          explanation:
            'Grades final performance on held-out test samples and generates probability predictions for brand-new inputs.',
          keywords: ['evaluate', 'predict', 'inference', 'accuracy', 'test'],
        },
        {
          id: 'tf-save-load',
          level: 'next',
          title: 'Save and reload a Keras model (.keras)',
          command:
            'model.save("image_classifier.keras")\nreloaded = keras.models.load_model("image_classifier.keras")',
          explanation:
            'Saves the full network architecture, trained weights, and optimizer state into one portable .keras file for reuse or deployment.',
          keywords: ['save', 'load_model', 'keras', 'export', 'checkpoint'],
        },
      ],
    },
  ],
};
