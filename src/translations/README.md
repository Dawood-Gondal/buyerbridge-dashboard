## Translation
Currently, the `i18n` library serves as our project's default translation tool for strings. By implementing this library, we can easily use text in various parts of the application, support multiple languages, and enjoy various other benefits. Additionally, the library generates helpful functions within Vue files to streamline the translation process.

### How to use it?
Typically, i18n is utilized within a Vue file, and it can be implemented in two primary areas: the template and the JavaScript portion of the file. Below are the steps to use i18n in both of these areas.

#### Basic knowledge across uses
As a standard, `i18n` employs a helper function, `$t('path.to.translation')`, to access the translations that have been configured or created. To create a translation, navigate to the translation file, select the desired language, and begin creating the translation within the corresponding JSON file.

#### Determing the correct path
When creating a path for a translation, it is helpful to conceptualize it as a component. The outermost layer should represent a specific area of the application, such as `AdDeployment, AdBuilder, Dashboard`, etc. This allows for containers to be created for translations that can be reused throughout the application. As needed, the path can be further refined. Here is an example:

```javascript
<deployment-modal>
    <header>
        <p></p>
    </header>
    <body>
        <panel key='panel1'/>
        <panel key='panel2'/>
    </body>
</deployment-modal>
```

So, how can I create a translation for the title for example?
```json
adDeployment: {
    modal: {
        title: 'foo',
        body: {
            panel: {
                title: 'bar',
            }
        }
    }
}
```

As you can see, the translation structure was created based on the component tree, making it easier to follow and maintain.

#### Using on template
To use `i18n` within a template, you can utilize the `$t()` helper function provided by the i18n library. Using the example created above:

```javascript
    <p> {{ $t('adDeployment.modal.title') }} </p>
```

#### Using on the script
You can still use the `$t()` function within the JavaScript portion of a Vue file. The only difference is that you will need to add this. before the call. Here is an example:

```javascript
    method() {
        return this.$t('adDeployment.modal.title')
    }
```


#### Creating dynamic translation
If you find yourself in a scenario where you need to dynamically render a translation, such as in a multipurpose component, you can use computed methods to dynamically pass the string. Here is an example:

```javascript
    <p> {{ $t(title) }} </p>

    method() {
        if (condition) {
            return 'adDeployment.modal.title1'
        }

        return 'adDeployment.modal.title2'
    }
```

#### Supported languages
At the moment, the app supports:
- English