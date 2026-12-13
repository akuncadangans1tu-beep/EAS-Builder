using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;

public class DialogWindowController : MonoBehaviour
{

    public Transform dialog;
    public float xPos;
    public bool useScale;
    public float scale;

    // Start is called before the first frame update
    void Start()
    {
        //bg.canvasRenderer.SetAlpha(0);
        if (useScale)
        {
            dialog.localScale = Vector2.zero;
        }
    }

    public void Awake()
    {
        if (useScale)
        {
            dialog.localScale = Vector2.zero;
        }
    }

    private void OnEnable()
    {
        if(!useScale)
        {
            dialog.localPosition = new Vector2(-Screen.width, 0);
            dialog.LeanMoveLocalX(xPos, 0.7f).setEaseOutExpo();
            
        }
        else
        {
            dialog.gameObject.LeanScale(Vector2.one, 0.7f).setEaseOutExpo();
            
        }
    }

    public void CloseDialog()
    {
        if (!useScale)
        {
            dialog.LeanMoveLocalX(-Screen.width, 0.7f).setEaseInBack().setOnComplete(OnComplete);
            
            return;
        }
        else
        {
            dialog.gameObject.LeanScale(new Vector2(0f, 0f), 0.7f).setEaseInBack().setOnComplete(OnComplete);
            
            return;
        }
    }

    void OnComplete()
    {
        gameObject.SetActive(false);
    }

    // Update is called once per frame
    void Update()
    {
        
    }
}
