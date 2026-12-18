const isObject = (value) =>
    value !== null && typeof value === 'object' && !Array.isArray(value);


// Merge user entered values with sample values.
export const mergeResumeData = (userData, sampleData) => {
    if (Array.isArray(sampleData)) {
        const useArray = Array.isArray(userData) ? userData : [];
        const length = Math.max(useArray.length, sampleData.length);

        return Array.from({ length }, (_, index) => 
            mergeResumeData(useArray[index], sampleData[index])
        );
    }
    if (isObject(sampleData)) {
        const useObject = isObject(userData) ? userData : {};
        const keys = new Set([
            ...Object.keys(useObject),
            ...Object.keys(sampleData)
        ]);

        return Object.fromEntries(
            [...keys].map(key => [
                key,
                mergeResumeData(useObject[key], sampleData[key])
            ])
        );
    }
    if (typeof userData === 'string') {
        return userData.trim() ? userData : sampleData ?? '';
    }

    return userData ?? sampleData;
}

// check whether the user has entered any actual resume information
export const hasResumeContent = (value) => {
    if (typeof value === 'string') {
        return value.trim().length > 0;
    }

    if (Array.isArray(value)) {
        return value.some(item => hasResumeContent(item));
    }

    if (isObject(value)) {
        return Object.values(value).some(item => hasResumeContent(item));
    }

    return value !== null && value !== undefined;
}