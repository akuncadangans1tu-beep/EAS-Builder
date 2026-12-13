using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.SceneManagement;
using UnityEngine.Events;

public class MainMenu : MonoBehaviour
{
    public AudioSource menuSound;
    public UnityEvent clearSave;

    public void ChangeScene(string scene)
    {
        SceneManager.LoadScene(scene);
    }

    public void VisitURL(string url)
    {
        Application.OpenURL(url);
    }

    public void ButtonSound()
    {
        float pitch = Random.Range(0.9f, 1.15f);
        menuSound.Play();
        menuSound.pitch = pitch;
    }

    public void ClearSaveData()
    {
        clearSave.Invoke();
    }

    public void ClearSaveYes()
    {
        PlayerPrefs.DeleteAll();
    }
}
